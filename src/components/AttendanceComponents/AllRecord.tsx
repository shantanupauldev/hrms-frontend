import { Fragment, useMemo, useState } from "react";
import { useAllAttendance } from "@/hooks/useAttendance";
import { useEmpActiveList } from "@/hooks/useEmployees";
import type { GetAllAttendanceParams } from "@/serverActions/attendanceAction";
import { formatTo12Hour } from "@/Utility/formatTime";
import { MapPin, Briefcase, Calendar, X, Filter, ArrowUpDown } from "lucide-react";

const getLastClockOut = (times?: string[] | null) =>
  times && times.length ? times[times.length - 1] : null;

const statusClassMap: Record<string, string> = {
  PRESENT: "bg-emerald-50 text-emerald-600 border-emerald-100",
  FULL_DAY: "bg-emerald-50 text-emerald-600 border-emerald-100",
  HALF_DAY: "bg-amber-50 text-amber-600 border-amber-100",
  ABSENT: "bg-rose-50 text-rose-600 border-rose-100",
  WEEK_OFF: "bg-slate-100 text-slate-500 border-slate-200",
  HOLIDAY: "bg-violet-50 text-violet-600 border-violet-100",
  WORK_FROM_HOME: "bg-sky-50 text-sky-600 border-sky-100",
  LEAVE: "bg-amber-50 text-amber-600 border-amber-100",
};

const DAY_TYPE_OVERRIDES = ["HOLIDAY", "WEEK_OFF", "LEAVE"];
const PRESENCE_STATUSES = ["PRESENT", "HALF_DAY"];

// A holiday/week-off/leave day the employee still clocked in on should show
// both — the day's nature and that they were actually present — instead of
// only the day type, which otherwise hides real attendance.
const getDisplayStatuses = (record: any): string[] => {
  if (
    DAY_TYPE_OVERRIDES.includes(record.status) &&
    PRESENCE_STATUSES.includes(record.workStatus)
  ) {
    return [record.status, record.workStatus];
  }
  return [record.status || "—"];
};

const STATUS_OPTIONS = [
  "PRESENT",
  "HALF_DAY",
  "ABSENT",
  "HOLIDAY",
  "WEEK_OFF",
  "LEAVE",
  "WORK_FROM_HOME",
] as const;

const SORT_OPTIONS = [
  { value: "createdAt", label: "Created at" },
  { value: "date", label: "Date" },
  { value: "totalWorkingHours", label: "Working hours" },
  { value: "status", label: "Status" },
  { value: "workStatus", label: "Work status" },
  { value: "dayType", label: "Day type" },
] as const;

const MONTH_OPTIONS = [
  { value: 1, label: "January" },
  { value: 2, label: "February" },
  { value: 3, label: "March" },
  { value: 4, label: "April" },
  { value: 5, label: "May" },
  { value: 6, label: "June" },
  { value: 7, label: "July" },
  { value: 8, label: "August" },
  { value: 9, label: "September" },
  { value: 10, label: "October" },
  { value: 11, label: "November" },
  { value: 12, label: "December" },
];

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const formatDateHeading = (date: string) =>
  new Date(date).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

const groupByDate = (list: any[]) => {
  const groups: { date: string; records: any[] }[] = [];
  const indexByDate = new Map<string, number>();
  list.forEach((record) => {
    const key = record.date;
    if (!indexByDate.has(key)) {
      indexByDate.set(key, groups.length);
      groups.push({ date: key, records: [] });
    }
    groups[indexByDate.get(key)!].records.push(record);
  });
  return groups;
};

const formatHours = (hours?: number) =>
  typeof hours === "number" ? `${hours.toFixed(2)} hrs` : "0.00 hrs";

const safeTime = (time?: string | null) => (time ? formatTo12Hour(time) : "—");

interface AllRecordProps {
  filters?: GetAllAttendanceParams;
}

const LIMIT = 10;

const fieldCls =
  "w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";
const selectCls = `${fieldCls} cursor-pointer`;
const labelCls = "text-[11px] font-medium text-slate-500";

const AllRecord: React.FC<AllRecordProps> = ({ filters: externalFilters }) => {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<string>("");
  const [employeeId, setEmployeeId] = useState<string>("");
  const [month, setMonth] = useState<string>("");
  const [year, setYear] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("createdAt");
  const [order, setOrder] = useState<"ASC" | "DESC">("DESC");
  const [page, setPage] = useState(1);

  const filters: GetAllAttendanceParams = {
    ...externalFilters,
    page,
    limit: LIMIT,
    search: search || undefined,
    status: (status || undefined) as GetAllAttendanceParams["status"],
    employeeId: employeeId ? Number(employeeId) : undefined,
    month: month ? Number(month) : undefined,
    year: year ? Number(year) : undefined,
    sortBy: sortBy as GetAllAttendanceParams["sortBy"],
    order,
  };

  const { data, isLoading } = useAllAttendance(filters);
  const { data: empData, isLoading: empLoading } = useEmpActiveList();
  const employees: any[] = empData?.data ?? empData ?? [];
  const records = data?.data ?? [];
  const dateGroups = useMemo(() => groupByDate(records), [records]);
  const pagination = data?.pagination;
  const totalPages = pagination?.totalPages ?? 1;
  const total = pagination?.total ?? records.length;

  const activeFilterCount = [search, status, employeeId, month, year].filter(
    Boolean,
  ).length;
  const hasActiveFilter = activeFilterCount > 0;

  const resetPage = () => setPage(1);

  const clearFilters = () => {
    setSearch("");
    setStatus("");
    setEmployeeId("");
    setMonth("");
    setYear("");
    setSortBy("createdAt");
    setOrder("DESC");
    setPage(1);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-slate-100 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Filter size={13} className="text-slate-400" />
            Filters
            {hasActiveFilter && (
              <span className="ml-0.5 h-4 min-w-4 px-1 rounded-full bg-blue-600 text-white text-[10px] font-semibold flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </div>
          {hasActiveFilter && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-blue-600 transition-colors cursor-pointer"
            >
              <X size={12} /> Clear all
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="flex flex-col gap-1">
            <label className={labelCls}>Search</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Name or code…"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  resetPage();
                }}
                className={fieldCls}
              />
              {search && (
                <button
                  onClick={() => {
                    setSearch("");
                    resetPage();
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X size={12} />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className={labelCls}>Status</label>
            <select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                resetPage();
              }}
              className={selectCls}
            >
              <option value="">All statuses</option>
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s.replace(/_/g, " ")}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className={labelCls}>Employee</label>
            <select
              value={employeeId}
              disabled={empLoading}
              onChange={(e) => {
                setEmployeeId(e.target.value);
                resetPage();
              }}
              className={`${selectCls} disabled:opacity-60`}
            >
              <option value="">
                {empLoading ? "Loading…" : "All employees"}
              </option>
              {employees.map((emp: any) => (
                <option key={emp.id} value={emp.id}>
                  {(emp.user?.fullName || emp.name || emp.employeeCode) ??
                    `#${emp.id}`}
                  {emp.employeeCode ? ` — ${emp.employeeCode}` : ""}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className={labelCls}>Month</label>
            <select
              value={month}
              onChange={(e) => {
                setMonth(e.target.value);
                resetPage();
              }}
              className={selectCls}
            >
              <option value="">All months</option>
              {MONTH_OPTIONS.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className={labelCls}>Year</label>
            <input
              type="number"
              placeholder="e.g. 2026"
              value={year}
              onChange={(e) => {
                setYear(e.target.value);
                resetPage();
              }}
              className={fieldCls}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className={labelCls}>Sort by</label>
            <div className="flex gap-1.5">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={`${selectCls} flex-1`}
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <button
                onClick={() => setOrder((o) => (o === "ASC" ? "DESC" : "ASC"))}
                title={`Order: ${order}`}
                className="px-2.5 border border-slate-300 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer transition inline-flex items-center gap-1"
              >
                <ArrowUpDown size={12} />
                {order}
              </button>
            </div>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="py-16 text-center text-sm text-slate-500 animate-pulse">
          Loading records…
        </div>
      ) : records.length === 0 ? (
        <div className="py-16 text-center text-sm font-medium text-slate-500">
          No records found
        </div>
      ) : (
        <>
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  {[
                    "Employee",
                    "Code",
                    "Date",
                    "Clock in",
                    "Clock out",
                    "Status",
                    "Location",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {dateGroups.map((group) => (
                  <Fragment key={group.date}>
                    <tr>
                      <td
                        colSpan={7}
                        className="px-6 pt-5 pb-2 bg-slate-50/80 border-b border-slate-100"
                      >
                        <span className="text-xs font-semibold text-slate-600">
                          {formatDateHeading(group.date)}
                        </span>
                        <span className="ml-2 text-[10px] font-medium text-slate-400">
                          ({group.records.length} record
                          {group.records.length > 1 ? "s" : ""})
                        </span>
                      </td>
                    </tr>
                    {group.records.map((record: any) => {
                      const emp = record.employee;
                      const lastOut = getLastClockOut(record.clockOutTimes);
                      return (
                        <tr
                          key={record.id}
                          className="border-b border-slate-100 hover:bg-slate-50/80 transition-colors"
                        >
                          <td className="px-6 py-3">
                            <div className="font-semibold text-slate-800 text-sm">
                              {emp?.user?.fullName || "—"}
                            </div>
                            <div className="text-xs text-slate-400">
                              {emp?.designation}
                            </div>
                          </td>
                          <td className="px-6 py-3 text-xs text-slate-500">
                            {emp?.employeeCode}
                          </td>
                          <td className="px-6 py-3 text-sm text-slate-600">
                            {formatDate(record.date)}
                          </td>
                          <td
                            className={`px-6 py-3 text-sm font-medium ${
                              record.isPunctualClockIn
                                ? "text-blue-600"
                                : "text-rose-500"
                            }`}
                          >
                            {safeTime(record.clockInTime)}
                          </td>
                          <td
                            className={`px-6 py-3 text-sm font-medium ${
                              record.isPunctualClockOut
                                ? "text-blue-600"
                                : "text-rose-500"
                            }`}
                          >
                            {safeTime(lastOut)}
                          </td>
                          <td className="px-6 py-3">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              {getDisplayStatuses(record).map((s) => (
                                <span
                                  key={s}
                                  className={`px-2.5 py-0.5 text-[10px] font-semibold rounded-full border ${
                                    statusClassMap[s] ||
                                    "bg-slate-100 text-slate-600 border-slate-200"
                                  }`}
                                >
                                  {s}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="px-6 py-3 text-xs text-slate-500 max-w-xs">
                            {record.location || "—"}
                          </td>
                        </tr>
                      );
                    })}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>

          <div className="lg:hidden flex flex-col gap-4 p-4">
            {dateGroups.map((group) => (
              <div key={group.date} className="flex flex-col gap-3">
                <div className="flex items-center gap-2 px-1">
                  <span className="text-xs font-semibold text-slate-600">
                    {formatDateHeading(group.date)}
                  </span>
                  <span className="text-[10px] font-medium text-slate-400">
                    ({group.records.length} record
                    {group.records.length > 1 ? "s" : ""})
                  </span>
                </div>
                {group.records.map((record: any) => {
                  const emp = record.employee;
                  const lastOut = getLastClockOut(record.clockOutTimes);
                  return (
                    <div
                      key={record.id}
                      className="bg-white border border-slate-200 rounded-xl p-4"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-semibold uppercase shrink-0">
                            {emp?.user?.fullName?.charAt(0) || "?"}
                          </div>
                          <div>
                            <h4 className="font-semibold text-slate-900 text-sm leading-tight">
                              {emp?.user?.fullName || "—"}
                            </h4>
                            <p className="text-xs text-slate-400 mt-0.5">
                              {emp?.employeeCode || "—"} · {emp?.department || "—"}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 flex-wrap justify-end">
                          {getDisplayStatuses(record).map((s) => (
                            <span
                              key={s}
                              className={`px-2.5 py-0.5 text-[10px] font-semibold rounded-full border ${
                                statusClassMap[s] ||
                                "bg-slate-100 text-slate-600 border-slate-200"
                              }`}
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-y-3 border-t border-slate-100 pt-3">
                        <div className="flex items-center gap-2">
                          <Calendar size={14} className="text-slate-400" />
                          <span className="text-xs font-medium text-slate-700">
                            {formatDate(record.date)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Briefcase size={14} className="text-slate-400" />
                          <span className="text-xs font-medium text-slate-700">
                            {formatHours(record.totalWorkingHours)}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[10px] text-slate-400 font-medium">
                            Clock in
                          </span>
                          <span
                            className={`text-sm font-semibold ${
                              record.isPunctualClockIn
                                ? "text-blue-600"
                                : "text-rose-500"
                            }`}
                          >
                            {safeTime(record.clockInTime)}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[10px] text-slate-400 font-medium">
                            Clock out
                          </span>
                          <span
                            className={`text-sm font-semibold ${
                              record.isPunctualClockOut
                                ? "text-blue-600"
                                : "text-rose-500"
                            }`}
                          >
                            {safeTime(lastOut)}
                          </span>
                        </div>
                      </div>

                      {record.location && (
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-500 bg-slate-50 mt-3 p-2 rounded-lg border border-slate-100">
                          <MapPin size={12} className="shrink-0" />
                          <span>{record.location}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="px-6 py-3 bg-slate-50/60 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-3">
            <span className="text-xs text-slate-500">
              Total: {total} · Page {page} of {totalPages || 1}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
              >
                Previous
              </button>
              <button
                onClick={() =>
                  setPage((p) => Math.min(totalPages || 1, p + 1))
                }
                disabled={page >= (totalPages || 1)}
                className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AllRecord;
