import { useAttendanceByEmpIdOnlyAdmin } from "@/hooks/useAttendance";
import { getRouteApi, Link } from "@tanstack/react-router";
import { formatTo12Hour } from "@/Utility/formatTime";
import Spinner from "../ui/Spinner";
import { ArrowLeft, Calendar, MapPin, Info, Timer } from "lucide-react";
import { useState } from "react";

const routeApi = getRouteApi("/attendance-record/$empId");

const getLastClockOut = (times?: string[] | null) =>
  times && times.length ? times[times.length - 1] : null;

const statusClassMap: Record<string, string> = {
  PRESENT: "bg-emerald-50 text-emerald-600 border-emerald-100",
  FULL_DAY: "bg-emerald-50 text-emerald-600 border-emerald-100",
  HALF_DAY: "bg-amber-50 text-amber-600 border-amber-100",
  ABSENT: "bg-rose-50 text-rose-600 border-rose-100",
  LEAVE: "bg-amber-50 text-amber-600 border-amber-100",
  WEEK_OFF: "bg-slate-100 text-slate-500 border-slate-200",
  HOLIDAY: "bg-violet-50 text-violet-600 border-violet-100",
  WORK_FROM_HOME: "bg-sky-50 text-sky-600 border-sky-100",
};

const getDisplayStatus = (record: any) =>
  record.status && record.status !== "WORKING_DAY"
    ? record.status
    : record.workStatus;

const DAY_TYPE_OVERRIDES = ["HOLIDAY", "WEEK_OFF", "LEAVE"];
const PRESENCE_STATUSES = ["PRESENT", "HALF_DAY"];

// A holiday/week-off/leave day the employee still clocked in on should show
// both — the day's nature and that they were actually present — instead of
// only the day type, which otherwise hides real attendance.
const getDisplayStatuses = (record: any): string[] => {
  const primary = getDisplayStatus(record);
  if (
    DAY_TYPE_OVERRIDES.includes(primary) &&
    PRESENCE_STATUSES.includes(record.workStatus)
  ) {
    return [primary, record.workStatus];
  }
  return [primary];
};

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const safeTime = (time?: string | null) => (time ? formatTo12Hour(time) : "—");

const MONTHS = [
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

const currentYear = new Date().getFullYear();
const YEARS = Array.from({ length: 5 }, (_, i) => currentYear - i);

const selectCls =
  "h-9 px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer";

const ShowRecordsById = () => {
  const empId = routeApi.useLoaderData();
  const [month, setMonth] = useState<number>(new Date().getMonth() + 1);
  const [year, setYear] = useState<number>(currentYear);
  const { data, isLoading } = useAttendanceByEmpIdOnlyAdmin(empId, month, year);

  if (isLoading) return <Spinner />;

  const MonthYearFilter = () => (
    <div className="flex flex-wrap items-center gap-2">
      <select
        value={month}
        onChange={(e) => setMonth(Number(e.target.value))}
        className={selectCls}
      >
        {MONTHS.map((m) => (
          <option key={m.value} value={m.value}>
            {m.label}
          </option>
        ))}
      </select>
      <select
        value={year}
        onChange={(e) => setYear(Number(e.target.value))}
        className={selectCls}
      >
        {YEARS.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>
    </div>
  );

  const BackLink = () => (
    <Link
      to="/attendance"
      className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors"
    >
      <ArrowLeft size={16} /> Back to attendance
    </Link>
  );

  if (!data || !data.records || data.records.length === 0) {
    return (
      <div className="max-w-5xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <BackLink />
          <MonthYearFilter />
        </div>
        <div className="bg-white border border-dashed border-slate-300 rounded-xl py-16 text-center">
          <Info className="mx-auto text-blue-500 mb-3" size={28} />
          <p className="text-sm font-medium text-slate-600">
            No attendance records found for this month
          </p>
        </div>
      </div>
    );
  }

  const todayStr = new Date().toLocaleDateString("en-CA");
  const sortedRecords = [...data.records].sort((a: any, b: any) => {
    const aDate = new Date(a.date).toLocaleDateString("en-CA");
    const bDate = new Date(b.date).toLocaleDateString("en-CA");
    if (aDate === todayStr) return -1;
    if (bDate === todayStr) return 1;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  return (
    <div className="max-w-5xl space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <BackLink />
        <div className="flex flex-wrap items-center gap-3">
          <MonthYearFilter />
          <span className="text-xs text-slate-500">
            <span className="font-semibold text-slate-800">
              {data.totalRecords ?? data.records.length}
            </span>{" "}
            record{(data.totalRecords ?? data.records.length) === 1 ? "" : "s"}
          </span>
        </div>
      </div>

      <div className="lg:hidden space-y-3">
        {sortedRecords.map((record: any, index) => {
          const lastClockOut = getLastClockOut(record.clockOutTimes);
          const isToday =
            new Date(record.date).toLocaleDateString("en-CA") === todayStr;

          return (
            <div
              key={record.id ?? index}
              className={`bg-white border rounded-xl p-4 ${
                isToday ? "border-blue-200 bg-blue-50/40" : "border-slate-200"
              }`}
            >
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-2">
                  <Calendar size={14} className="text-slate-400" />
                  <span className="font-semibold text-slate-900 text-sm">
                    {formatDate(record.date)}
                  </span>
                </div>
                <div className="flex flex-col items-end gap-1">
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
                  {record.leaveType ? (
                    <span className="text-[11px] text-slate-400">
                      ({record.leaveType})
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                <div className="flex flex-col">
                  <span className="text-[11px] text-slate-400 font-medium">
                    In time
                  </span>
                  <span
                    className={`font-semibold ${
                      record.isPunctualClockIn
                        ? "text-blue-600"
                        : "text-rose-500"
                    }`}
                  >
                    {safeTime(record.clockInTime)}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-slate-400 font-medium">
                    Out time
                  </span>
                  <span
                    className={`font-semibold ${
                      record.isPunctualClockOut
                        ? "text-blue-600"
                        : "text-rose-500"
                    }`}
                  >
                    {safeTime(lastClockOut)}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Timer size={14} />
                  <span className="font-mono">
                    {record.formattedWorkingHours}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-400">
                  <MapPin size={12} />
                  <span className="max-w-30 truncate">
                    {record.location || "Remote"}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="hidden lg:block bg-white border border-slate-200 rounded-xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              {["Date", "Clock in", "Last out", "Hours", "Status", "Location"].map(
                (h, i) => (
                  <th
                    key={h}
                    className={`px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 ${
                      i === 3 ? "text-center" : ""
                    }`}
                  >
                    {h}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sortedRecords.map((record: any, index) => {
              const lastClockOut = getLastClockOut(record.clockOutTimes);
              const isToday =
                new Date(record.date).toLocaleDateString("en-CA") === todayStr;

              return (
                <tr
                  key={record.id ?? index}
                  className={`hover:bg-slate-50/80 transition-colors ${
                    isToday ? "bg-blue-50/40" : ""
                  }`}
                >
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2 font-medium text-slate-800 text-sm">
                      {formatDate(record.date)}
                      {isToday && (
                        <span className="bg-blue-600 text-[9px] text-white px-1.5 py-0.5 rounded-full font-semibold">
                          TODAY
                        </span>
                      )}
                    </div>
                  </td>
                  <td
                    className={`px-6 py-3 text-sm ${
                      record.clockInTime
                        ? record.isPunctualClockIn
                          ? "text-blue-600"
                          : "text-rose-500"
                        : "text-slate-300"
                    }`}
                  >
                    {safeTime(record.clockInTime)}
                  </td>
                  <td
                    className={`px-6 py-3 text-sm ${
                      lastClockOut
                        ? record.isPunctualClockOut
                          ? "text-blue-600"
                          : "text-rose-500"
                        : "text-slate-300"
                    }`}
                  >
                    {safeTime(lastClockOut)}
                  </td>
                  <td className="px-6 py-3 text-sm font-mono text-slate-700 text-center">
                    {record.formattedWorkingHours}
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {getDisplayStatuses(record).map((s) => (
                          <span
                            key={s}
                            className={`px-2.5 py-0.5 text-[10px] font-semibold rounded-full border inline-block w-fit ${
                              statusClassMap[s] ||
                              "bg-slate-100 text-slate-600 border-slate-200"
                            }`}
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                      {record.leaveType && (
                        <span className="text-[11px] text-slate-400">
                          ({record.leaveType})
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-3 text-sm text-slate-500 max-w-44 truncate">
                    {record.location || "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ShowRecordsById;
