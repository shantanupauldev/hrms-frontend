import { useState } from "react";
import dayjs from "dayjs";
import { IndianRupee, Search, X } from "lucide-react";
import { useCorrectionPenalties } from "@/hooks/useAttendanceCorrection";
import { useEmpActiveList } from "@/hooks/useEmployees";
import Pagination from "@/components/ui/Pagination";

const MONTHS = [
  "",
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const currentYear = new Date().getFullYear();
const YEARS = [currentYear - 2, currentYear - 1, currentYear, currentYear + 1];

const typeStyle: Record<string, string> = {
  CLOCK_IN: "bg-blue-50 text-blue-600 border-blue-100",
  CLOCK_OUT: "bg-indigo-50 text-indigo-600 border-indigo-100",
};

const fieldCls =
  "px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";

const CorrectionPenaltiesList = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState("");
  const [employeeId, setEmployeeId] = useState<string>("");
  const [month, setMonth] = useState<string>("");
  const [year, setYear] = useState<string>("");

  const { data, isLoading } = useCorrectionPenalties(
    page,
    limit,
    employeeId ? Number(employeeId) : undefined,
    search || undefined,
    month ? Number(month) : undefined,
    year ? Number(year) : undefined,
  );
  const { data: empData, isLoading: empLoading } = useEmpActiveList();
  const employees: any[] = empData?.data ?? empData ?? [];

  const items: any[] = data?.data ?? [];
  const total: number = data?.total ?? 0;

  const hasActiveFilter = !!(search || employeeId || month || year);

  const clearFilter = () => {
    setSearch("");
    setEmployeeId("");
    setMonth("");
    setYear("");
    setPage(1);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 p-4 border-b border-slate-100">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Correction penalties
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {total} total · independent of payroll generation
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-full sm:w-44">
            <Search
              size={13}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search name or code…"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className={`${fieldCls} w-full pl-8`}
            />
          </div>

          <select
            value={employeeId}
            disabled={empLoading}
            onChange={(e) => {
              setEmployeeId(e.target.value);
              setPage(1);
            }}
            className={`${fieldCls} cursor-pointer disabled:opacity-60 w-full sm:w-48`}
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

          <select
            value={month}
            onChange={(e) => {
              setMonth(e.target.value);
              setPage(1);
            }}
            className={`${fieldCls} cursor-pointer`}
          >
            <option value="">All months</option>
            {MONTHS.slice(1).map((m, i) => (
              <option key={m} value={i + 1}>
                {m}
              </option>
            ))}
          </select>

          <select
            value={year}
            onChange={(e) => {
              setYear(e.target.value);
              setPage(1);
            }}
            className={`${fieldCls} cursor-pointer`}
          >
            <option value="">All years</option>
            {YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={clearFilter}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-slate-200 rounded-lg text-xs font-medium text-slate-500 hover:bg-slate-50 cursor-pointer"
            >
              <X size={12} /> Clear
            </button>
          )}
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-16">
          <div className="h-6 w-6 border-2 border-slate-200 border-t-blue-500 rounded-full animate-spin" />
        </div>
      ) : items.length === 0 ? (
        <div className="py-16 text-center text-sm font-medium text-slate-500">
          {hasActiveFilter
            ? "No penalties match your filters"
            : "No correction penalties recorded"}
        </div>
      ) : (
        <>
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  {["Employee", "Correction", "Payroll period", "Incurred at"].map(
                    (h) => (
                      <th
                        key={h}
                        className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400"
                      >
                        {h}
                      </th>
                    ),
                  )}
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-right">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((p) => (
                  <tr
                    key={p.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-800 text-sm">
                        {p.employee?.name ?? "—"}
                      </div>
                      <div className="text-xs text-slate-400">
                        {p.employee?.employeeCode}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {p.correction ? (
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border uppercase whitespace-nowrap ${
                              typeStyle[p.correction.type] ?? ""
                            }`}
                          >
                            {p.correction.type === "CLOCK_IN"
                              ? "Clock in"
                              : "Clock out"}
                          </span>
                          <span className="font-mono text-xs text-slate-500">
                            {p.correction.date}
                          </span>
                        </div>
                      ) : (
                        <span className="text-slate-300 text-xs">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-slate-600 whitespace-nowrap">
                      {MONTHS[p.month]} {p.year}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
                      {dayjs(p.createdAt).format("DD MMM YYYY, hh:mm A")}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="inline-flex items-center gap-0.5 font-semibold text-rose-600">
                        <IndianRupee size={12} />
                        {Number(p.amount).toFixed(2)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden divide-y divide-slate-100">
            {items.map((p) => (
              <div key={p.id} className="p-4 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-800 text-sm truncate">
                      {p.employee?.name ?? "—"}
                    </p>
                    <p className="text-xs text-slate-400">
                      {p.employee?.employeeCode}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-0.5 font-semibold text-rose-600 shrink-0">
                    <IndianRupee size={12} />
                    {Number(p.amount).toFixed(2)}
                  </span>
                </div>
                {p.correction && (
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border uppercase whitespace-nowrap ${
                        typeStyle[p.correction.type] ?? ""
                      }`}
                    >
                      {p.correction.type === "CLOCK_IN"
                        ? "Clock in"
                        : "Clock out"}
                    </span>
                    <span className="font-mono text-xs text-slate-500">
                      {p.correction.date}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span className="font-medium text-slate-600">
                    {MONTHS[p.month]} {p.year}
                  </span>
                  <span>
                    {dayjs(p.createdAt).format("DD MMM YYYY, hh:mm A")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {!isLoading && items.length > 0 && (
        <Pagination
          page={page}
          pageSize={limit}
          total={total}
          onPageChange={setPage}
          onPageSizeChange={(size) => {
            setLimit(size);
            setPage(1);
          }}
          itemLabel="penalties"
        />
      )}
    </div>
  );
};

export default CorrectionPenaltiesList;
