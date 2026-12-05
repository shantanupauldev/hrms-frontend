import { useMemo, useState } from "react";
import { useMonthlyAttendanceGrid } from "@/hooks/useAttendance";
import { useDownloadMonthlyGridExcel } from "@/hooks/useClientHooks";
import ErrorState from "@/components/ui/ErrorState";
import Pagination from "@/components/ui/Pagination";
import { FiSearch, FiGrid, FiCalendar, FiBarChart2, FiDownload, FiLoader } from "react-icons/fi";
import { BiChevronDown } from "react-icons/bi";

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const currentDate = new Date();
const currentYear = currentDate.getFullYear();
const YEARS = [currentYear - 1, currentYear, currentYear + 1];

const SUMMARY_COLUMNS = [
  "P", "PL", "UL", "SL", "H", "WFH", "A", "OL",
  "HSL", "HA", "HPL", "HUL", "Event", "Working", "Leave", "Holiday",
] as const;

const CODE_STYLES: Record<string, string> = {
  P: "bg-emerald-50 text-emerald-700",
  WFH: "bg-blue-50 text-blue-700",
  PL: "bg-indigo-50 text-indigo-700",
  UL: "bg-amber-50 text-amber-700",
  SL: "bg-rose-50 text-rose-700",
  OL: "bg-purple-50 text-purple-700",
  H: "bg-slate-100 text-slate-500",
  A: "bg-red-50 text-red-600",
  HSL: "bg-rose-50 text-rose-500",
  HA: "bg-red-50 text-red-500",
  HPL: "bg-indigo-50 text-indigo-500",
  HUL: "bg-amber-50 text-amber-600",
  E: "bg-pink-50 text-pink-600",
};

const LEGEND: [string, string][] = [
  ["P", "Present"],
  ["PL", "Planned leave"],
  ["UL", "Unplanned leave"],
  ["SL", "Sick leave"],
  ["OL", "Optional leave"],
  ["WFH", "Work from home"],
  ["H", "Holiday"],
  ["A", "Absent"],
  ["HSL", "Half-day sick leave"],
  ["HPL", "Half-day planned leave"],
  ["HUL", "Half-day unplanned leave"],
  ["HA", "Half-day absent"],
  ["E", "Event"],
];

const fmt = (n: number) => (Number.isInteger(n) ? n : n.toFixed(1));

const dayHeader = (date: string) => {
  const d = new Date(date + "T00:00:00");
  return {
    num: d.getDate(),
    weekday: d.toLocaleDateString("en-US", { weekday: "short" }).slice(0, 2),
  };
};

// Sticky #/ID/Name identity columns shared by both tables.
const IdentityHeaderCells = () => (
  <>
    <th className="sticky left-0 z-20 bg-slate-50 w-10 min-w-10 px-2 py-2.5 text-left text-xs font-semibold text-slate-400 border-b border-slate-100">
      #
    </th>
    <th className="sticky left-[40px] z-20 bg-slate-50 w-16 min-w-16 px-2 py-2.5 text-left text-xs font-semibold text-slate-400 border-b border-slate-100">
      ID
    </th>
    <th className="sticky left-[104px] z-20 bg-slate-50 w-28 min-w-28 max-w-28 sm:w-44 sm:min-w-44 sm:max-w-44 px-3 py-2.5 text-left text-xs font-semibold text-slate-400 border-b border-r border-slate-200">
      Name
    </th>
  </>
);

const IdentityRowCells = ({ emp, rowNumber }: { emp: any; rowNumber: number }) => (
  <>
    <td className="sticky left-0 z-10 bg-white w-10 min-w-10 px-2 py-2 text-xs text-slate-400 border-b border-slate-50">
      {rowNumber}
    </td>
    <td className="sticky left-[40px] z-10 bg-white w-16 min-w-16 px-2 py-2 text-xs text-slate-400 font-mono border-b border-slate-50">
      #{emp.id}
    </td>
    <td
      className="sticky left-[104px] z-10 bg-white w-28 min-w-28 max-w-28 sm:w-44 sm:min-w-44 sm:max-w-44 px-3 py-2 text-sm font-semibold text-slate-700 border-b border-r border-slate-200 whitespace-nowrap overflow-hidden text-ellipsis"
      title={emp.name}
    >
      {emp.name}
    </td>
  </>
);

const EmptyState = ({ search }: { search: string }) => (
  <div className="flex flex-col items-center justify-center py-14 text-slate-400">
    <FiGrid size={28} className="mb-2 text-slate-300" />
    <p className="text-sm font-semibold">
      {search ? "No employees match your search" : "No employees found"}
    </p>
  </div>
);

type ExportMode = "month" | "year" | "custom";

type ExportParams = {
  month?: number;
  year?: number;
  startDate?: string;
  endDate?: string;
  employeeId?: number;
  employeeName?: string;
};

// Lets the user download the register for a month, a full year, or a custom
// date range, optionally scoped to a single employee.
const ExportPanel = ({
  defaultMonth,
  defaultYear,
  isPending,
  employees,
  onDownload,
}: {
  defaultMonth: number;
  defaultYear: number;
  isPending: boolean;
  employees: any[];
  onDownload: (params: ExportParams) => void;
}) => {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<ExportMode>("month");
  const [expMonth, setExpMonth] = useState(defaultMonth);
  const [expYear, setExpYear] = useState(defaultYear);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [employeeId, setEmployeeId] = useState("");

  const customRangeInvalid = mode === "custom" && (!startDate || !endDate);

  const handleDownload = () => {
    const selectedEmp = employees.find((e) => String(e.id) === employeeId);
    const employeeName = selectedEmp
      ? selectedEmp.user?.fullName ?? selectedEmp.fullName ?? selectedEmp.name
      : undefined;
    const empIdNum = employeeId ? Number(employeeId) : undefined;

    if (mode === "custom") {
      onDownload({ startDate, endDate, employeeId: empIdNum, employeeName });
    } else if (mode === "year") {
      onDownload({ year: expYear, employeeId: empIdNum, employeeName });
    } else {
      onDownload({ month: expMonth, year: expYear, employeeId: empIdNum, employeeName });
    }
    setOpen(false);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        disabled={isPending}
        className="flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-600 text-white rounded-lg text-sm font-semibold hover:bg-emerald-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
      >
        {isPending ? <FiLoader size={14} className="animate-spin" /> : <FiDownload size={14} />}
        Download Excel
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-20 mt-1.5 w-80 max-w-[calc(100vw-2rem)] bg-white border border-slate-200 rounded-xl shadow-lg p-4 space-y-4">
            <div>
              <p className="text-xs font-medium text-slate-500 mb-2">Time period</p>
              <div className="flex rounded-lg border border-slate-200 overflow-hidden text-xs font-semibold">
                {([
                  { id: "month" as const, label: "Month" },
                  { id: "year" as const, label: "Year" },
                  { id: "custom" as const, label: "Custom" },
                ]).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setMode(opt.id)}
                    className={`flex-1 py-1.5 transition-colors cursor-pointer ${
                      mode === opt.id ? "bg-emerald-600 text-white" : "bg-white text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {mode === "month" && (
              <div className="flex gap-2">
                <select
                  value={expMonth}
                  onChange={(e) => setExpMonth(Number(e.target.value))}
                  className="flex-1 border border-slate-300 rounded-lg px-2 py-1.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                >
                  {MONTHS.map((m, i) => (
                    <option key={m} value={i + 1}>{m}</option>
                  ))}
                </select>
                <select
                  value={expYear}
                  onChange={(e) => setExpYear(Number(e.target.value))}
                  className="flex-1 border border-slate-300 rounded-lg px-2 py-1.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                >
                  {YEARS.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>
            )}

            {mode === "year" && (
              <select
                value={expYear}
                onChange={(e) => setExpYear(Number(e.target.value))}
                className="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              >
                {YEARS.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            )}

            {mode === "custom" && (
              <div className="flex gap-2">
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="flex-1 border border-slate-300 rounded-lg px-2 py-1.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
                <input
                  type="date"
                  value={endDate}
                  min={startDate || undefined}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="flex-1 border border-slate-300 rounded-lg px-2 py-1.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
            )}

            <div>
              <p className="text-xs font-medium text-slate-500 mb-2">Employee</p>
              <select
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              >
                <option value="">All employees</option>
                {employees.map((emp: any) => {
                  const name = emp.user?.fullName ?? emp.fullName ?? emp.name ?? `#${emp.id}`;
                  return (
                    <option key={emp.id} value={String(emp.id)}>
                      #{emp.id} — {name}
                    </option>
                  );
                })}
              </select>
            </div>

            <button
              type="button"
              onClick={handleDownload}
              disabled={isPending || customRangeInvalid}
              className="w-full flex items-center justify-center gap-2 py-2 bg-emerald-600 text-white rounded-lg text-sm font-semibold hover:bg-emerald-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              {isPending ? <FiLoader size={14} className="animate-spin" /> : <FiDownload size={14} />}
              Download
            </button>
          </div>
        </>
      )}
    </div>
  );
};

const RegisterTab = () => {
  const [month, setMonth] = useState(currentDate.getMonth() + 1);
  const [year, setYear] = useState(currentYear);
  const [search, setSearch] = useState("");

  const [dailyPage, setDailyPage] = useState(1);
  const [dailyPageSize, setDailyPageSize] = useState(10);

  const [summaryPage, setSummaryPage] = useState(1);
  const [summaryPageSize, setSummaryPageSize] = useState(10);

  const { data, isLoading, isError } = useMonthlyAttendanceGrid(month, year);
  const downloadExcel = useDownloadMonthlyGridExcel();

  const employees: any[] = data?.employees ?? [];
  const dates: string[] = data?.dates ?? [];

  const filtered = useMemo(() => {
    if (!search.trim()) return employees;
    const q = search.toLowerCase();
    return employees.filter(
      (e) =>
        e.name?.toLowerCase().includes(q) ||
        e.department?.toLowerCase().includes(q) ||
        String(e.id).includes(q),
    );
  }, [employees, search]);

  const dailyPaginated = useMemo(() => {
    const start = (dailyPage - 1) * dailyPageSize;
    return filtered.slice(start, start + dailyPageSize);
  }, [filtered, dailyPage, dailyPageSize]);

  const summaryPaginated = useMemo(() => {
    const start = (summaryPage - 1) * summaryPageSize;
    return filtered.slice(start, start + summaryPageSize);
  }, [filtered, summaryPage, summaryPageSize]);

  const handleSearch = (value: string) => {
    setSearch(value);
    setDailyPage(1);
    setSummaryPage(1);
  };

  const handleMonthChange = (value: number) => {
    setMonth(value);
    setDailyPage(1);
    setSummaryPage(1);
  };

  const handleYearChange = (value: number) => {
    setYear(value);
    setDailyPage(1);
    setSummaryPage(1);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <FiGrid size={16} />
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <select
                className="appearance-none bg-white border border-slate-300 rounded-lg pl-3 pr-7 py-1.5 text-sm font-medium text-slate-600 cursor-pointer outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                value={month}
                onChange={(e) => handleMonthChange(Number(e.target.value))}
              >
                {MONTHS.map((m, i) => (
                  <option key={m} value={i + 1}>{m}</option>
                ))}
              </select>
              <BiChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" />
            </div>
            <div className="relative">
              <select
                className="appearance-none bg-white border border-slate-300 rounded-lg pl-3 pr-7 py-1.5 text-sm font-medium text-slate-600 cursor-pointer outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                value={year}
                onChange={(e) => handleYearChange(Number(e.target.value))}
              >
                {YEARS.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
              <BiChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-stretch sm:flex-row sm:items-center gap-2">
          <div className="relative w-full sm:w-auto">
            <FiSearch
              size={13}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search by name, department, or ID"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-8 pr-3 py-1.5 border border-slate-300 rounded-lg text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 w-full sm:w-64"
            />
          </div>

          <ExportPanel
            defaultMonth={month}
            defaultYear={year}
            isPending={downloadExcel.isPending}
            employees={employees}
            onDownload={(params) => downloadExcel.mutate(params)}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1.5 px-1">
        {LEGEND.map(([code, label]) => (
          <span key={code} className="flex items-center gap-1.5 text-xs text-slate-500">
            <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${CODE_STYLES[code]}`}>
              {code}
            </span>
            {label}
          </span>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <FiCalendar size={15} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900">Daily Attendance</h4>
            <p className="text-xs text-slate-500 mt-0.5">What each employee did, day by day</p>
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center h-40">
            <div className="h-6 w-6 border-2 border-slate-200 border-t-blue-500 rounded-full animate-spin" />
          </div>
        ) : isError ? (
          <ErrorState />
        ) : filtered.length === 0 ? (
          <EmptyState search={search} />
        ) : (
          <div className="overflow-x-auto">
            <table className="text-sm border-separate border-spacing-0">
              <thead>
                <tr className="bg-slate-50">
                  <IdentityHeaderCells />
                  {dates.map((d) => {
                    const { num, weekday } = dayHeader(d);
                    return (
                      <th
                        key={d}
                        className="w-9 px-1 py-2 text-center text-xs font-semibold text-slate-400 border-b border-slate-100"
                      >
                        <div>{num}</div>
                        <div className="text-[9px] font-normal text-slate-300">{weekday}</div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {dailyPaginated.map((emp, idx) => (
                  <tr key={emp.id} className="hover:bg-slate-50/60 transition-colors">
                    <IdentityRowCells emp={emp} rowNumber={(dailyPage - 1) * dailyPageSize + idx + 1} />
                    {dates.map((d) => {
                      const code = emp.dayCodes?.[d];
                      return (
                        <td key={d} className="w-9 px-1 py-2 text-center border-b border-slate-50">
                          {code && (
                            <span
                              className={`inline-block px-1 py-0.5 rounded text-[10px] font-semibold ${CODE_STYLES[code] ?? "bg-slate-100 text-slate-500"}`}
                            >
                              {code}
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {filtered.length > 0 && (
          <Pagination
            page={dailyPage}
            pageSize={dailyPageSize}
            total={filtered.length}
            onPageChange={setDailyPage}
            onPageSizeChange={(size) => {
              setDailyPageSize(size);
              setDailyPage(1);
            }}
            itemLabel="employees"
          />
        )}
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <FiBarChart2 size={15} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900">Monthly Summary</h4>
            <p className="text-xs text-slate-500 mt-0.5">Totals for the month, per employee</p>
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center h-40">
            <div className="h-6 w-6 border-2 border-slate-200 border-t-blue-500 rounded-full animate-spin" />
          </div>
        ) : isError ? (
          <ErrorState />
        ) : filtered.length === 0 ? (
          <EmptyState search={search} />
        ) : (
          <div className="overflow-x-auto">
            <table className="text-sm border-separate border-spacing-0">
              <thead>
                <tr className="bg-slate-50">
                  <IdentityHeaderCells />
                  {SUMMARY_COLUMNS.map((col) => (
                    <th
                      key={col}
                      className="px-2.5 py-2.5 text-center text-xs font-semibold text-slate-500 border-b border-slate-100 whitespace-nowrap"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {summaryPaginated.map((emp, idx) => (
                  <tr key={emp.id} className="hover:bg-slate-50/60 transition-colors">
                    <IdentityRowCells emp={emp} rowNumber={(summaryPage - 1) * summaryPageSize + idx + 1} />
                    {SUMMARY_COLUMNS.map((col) => (
                      <td
                        key={col}
                        className="px-2.5 py-2 text-center text-xs font-semibold text-slate-600 border-b border-slate-50"
                      >
                        {fmt(emp.summary?.[col] ?? 0)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {filtered.length > 0 && (
          <Pagination
            page={summaryPage}
            pageSize={summaryPageSize}
            total={filtered.length}
            onPageChange={setSummaryPage}
            onPageSizeChange={(size) => {
              setSummaryPageSize(size);
              setSummaryPage(1);
            }}
            itemLabel="employees"
          />
        )}
      </div>
    </div>
  );
};

export default RegisterTab;
