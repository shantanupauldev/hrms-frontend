import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useAuthStore } from "@/components/store/auth.store";
import { useSelfEmpDetails } from "@/hooks/useEmp";
import { useEmpActiveList } from "@/hooks/useEmployees";
import { hasRole, Role } from "@/utils/roleAccess";
import {
  useDownloadMonthlyAttendanceReport,
  useDownloadYearlyAttendanceReport,
} from "@/hooks/useClientHooks";
import {
  useDownloadMonthlyLeaveReport,
  useDownloadYearlyLeaveReport,
} from "@/hooks/useClientLeave";
import {
  FileSpreadsheet,
  FileText,
  Loader2,
  Calendar,
  Activity,
  CalendarDays,
} from "lucide-react";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [{ title: "Reports | Hr Space" }],
  }),
  component: ReportsRouteComponent,
});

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

const YEARS = [2024, 2025, 2026, 2027, 2028, 2029, 2030];

const fieldCls =
  "w-full h-10 px-3 rounded-lg border border-slate-300 text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";
const labelCls = "block text-xs font-medium text-slate-600 mb-1.5";

function ReportsRouteComponent() {
  const [activeTab, setActiveTab] = useState<"attendance" | "leaves">(
    "attendance",
  );

  const authUser = useAuthStore((s) => s.user);
  const userRoles: Role[] = (authUser?.roles || []).map(
    (r) => r.toUpperCase() as Role,
  );

  const isEmployeeOnly =
    hasRole(userRoles, ["EMPLOYEE"]) &&
    !hasRole(userRoles, ["SUPER_ADMIN", "ADMIN", "HR", "MANAGER"]);

  const { data: selfEmp, isLoading: selfEmpLoading } = useSelfEmpDetails();
  const { data: empListData, isLoading: empListLoading } = useEmpActiveList();

  const employees = empListData?.data ?? [];
  const selfEmployeeId = selfEmp?.employee?.id;
  const selfEmployeeName =
    (selfEmp?.employee as any)?.user?.fullName ||
    (selfEmp?.employee as any)?.fullName;

  const [monthlyEmpId, setMonthlyEmpId] = useState<string>("");
  const [monthlyMonth, setMonthlyMonth] = useState<number>(
    new Date().getMonth() + 1,
  );
  const [monthlyYear, setMonthlyYear] = useState<number>(
    new Date().getFullYear(),
  );

  const [yearlyEmpId, setYearlyEmpId] = useState<string>("");
  const [yearlyYear, setYearlyYear] = useState<number>(new Date().getFullYear());

  useEffect(() => {
    if (isEmployeeOnly && selfEmployeeId) {
      const empIdStr = selfEmployeeId.toString();
      setMonthlyEmpId(empIdStr);
      setYearlyEmpId(empIdStr);
    }
  }, [isEmployeeOnly, selfEmployeeId]);

  const downloadMonthlyAttendance = useDownloadMonthlyAttendanceReport();
  const downloadYearlyAttendance = useDownloadYearlyAttendanceReport();
  const downloadMonthlyLeave = useDownloadMonthlyLeaveReport();
  const downloadYearlyLeave = useDownloadYearlyLeaveReport();

  const resolveEmpName = (empId?: number) => {
    if (!empId) return undefined;
    const found = employees.find((e: any) => e.id === empId);
    return (
      found?.user?.fullName ||
      found?.fullName ||
      (empId === selfEmployeeId ? selfEmployeeName : undefined)
    );
  };

  const handleDownloadMonthly = (format: "excel" | "pdf") => {
    const empId = monthlyEmpId ? Number(monthlyEmpId) : undefined;
    const empName = resolveEmpName(empId);
    const payload = {
      month: monthlyMonth,
      year: monthlyYear,
      format,
      employeeId: empId,
      employeeName: empName,
    };
    if (activeTab === "attendance") downloadMonthlyAttendance.mutate(payload);
    else downloadMonthlyLeave.mutate(payload);
  };

  const handleDownloadYearly = (format: "excel" | "pdf") => {
    const empId = yearlyEmpId ? Number(yearlyEmpId) : undefined;
    const empName = resolveEmpName(empId);
    const payload = {
      year: yearlyYear,
      format,
      employeeId: empId,
      employeeName: empName,
    };
    if (activeTab === "attendance") downloadYearlyAttendance.mutate(payload);
    else downloadYearlyLeave.mutate(payload);
  };

  const isLoadingData = selfEmpLoading || (empListLoading && !isEmployeeOnly);

  const isMonthlyLoading =
    downloadMonthlyAttendance.isPending || downloadMonthlyLeave.isPending;
  const monthlyLoadingFormat = downloadMonthlyAttendance.isPending
    ? downloadMonthlyAttendance.variables?.format
    : downloadMonthlyLeave.variables?.format;

  const isYearlyLoading =
    downloadYearlyAttendance.isPending || downloadYearlyLeave.isPending;
  const yearlyLoadingFormat = downloadYearlyAttendance.isPending
    ? downloadYearlyAttendance.variables?.format
    : downloadYearlyLeave.variables?.format;

  if (isLoadingData) {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          <p className="text-sm font-medium text-slate-500">
            Loading report options…
          </p>
        </div>
      </div>
    );
  }

  const kind = activeTab === "attendance" ? "attendance" : "leave";

  const EmployeeField = ({
    value,
    onChange,
  }: {
    value: string;
    onChange: (v: string) => void;
  }) => (
    <div>
      <label className={labelCls}>Employee</label>
      {isEmployeeOnly ? (
        <input
          type="text"
          className={`${fieldCls} bg-slate-100 text-slate-500 cursor-not-allowed`}
          value={selfEmployeeName || "Loading…"}
          disabled
        />
      ) : (
        <select
          className={`${fieldCls} cursor-pointer`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value="">All employees (whole organisation)</option>
          {employees.map((emp: any) => (
            <option key={emp.id} value={emp.id}>
              {emp.employeeCode} — {emp.user?.fullName || emp.fullName}
            </option>
          ))}
        </select>
      )}
    </div>
  );

  const DownloadButtons = ({
    loading,
    loadingFormat,
    onDownload,
  }: {
    loading: boolean;
    loadingFormat?: string;
    onDownload: (f: "excel" | "pdf") => void;
  }) => (
    <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
      <button
        onClick={() => onDownload("excel")}
        disabled={loading}
        className="flex-1 h-10 inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition disabled:opacity-50 cursor-pointer"
      >
        {loading && loadingFormat === "excel" ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <FileSpreadsheet className="h-4 w-4" />
        )}
        Excel
      </button>
      <button
        onClick={() => onDownload("pdf")}
        disabled={loading}
        className="flex-1 h-10 inline-flex items-center justify-center gap-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold transition disabled:opacity-50 cursor-pointer"
      >
        {loading && loadingFormat === "pdf" ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <FileText className="h-4 w-4" />
        )}
        PDF
      </button>
    </div>
  );

  return (
    <div className="space-y-4 max-w-5xl">
      <div>
        <h1 className="text-lg font-bold text-slate-900">Reports Center</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Generate and download Excel and PDF reports for attendance and leaves.
        </p>
      </div>

      <div className="overflow-x-auto no-scrollbar">
        <nav className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg w-fit">
          {(
            [
              { id: "attendance" as const, label: "Attendance reports", icon: <Activity className="w-4 h-4" /> },
              { id: "leaves" as const, label: "Leave reports", icon: <CalendarDays className="w-4 h-4" /> },
            ]
          ).map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`group flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? "bg-blue-600 text-white font-semibold"
                    : "text-slate-600 font-medium hover:bg-white hover:text-slate-900"
                }`}
              >
                <span
                  className={
                    active
                      ? "text-white"
                      : "text-slate-400 group-hover:text-slate-600"
                  }
                >
                  {t.icon}
                </span>
                <span>{t.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Calendar className="h-4.5 w-4.5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Monthly {kind} report
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Breakdown for a specific month
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <EmployeeField value={monthlyEmpId} onChange={setMonthlyEmpId} />
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Month</label>
                  <select
                    className={`${fieldCls} cursor-pointer`}
                    value={monthlyMonth}
                    onChange={(e) => setMonthlyMonth(Number(e.target.value))}
                  >
                    {MONTHS.map((m) => (
                      <option key={m.value} value={m.value}>
                        {m.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Year</label>
                  <select
                    className={`${fieldCls} cursor-pointer`}
                    value={monthlyYear}
                    onChange={(e) => setMonthlyYear(Number(e.target.value))}
                  >
                    {YEARS.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          <DownloadButtons
            loading={isMonthlyLoading}
            loadingFormat={monthlyLoadingFormat}
            onDownload={handleDownloadMonthly}
          />
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="h-9 w-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                <Calendar className="h-4.5 w-4.5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Yearly {kind} report
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Breakdown for an entire year
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <EmployeeField value={yearlyEmpId} onChange={setYearlyEmpId} />
              <div>
                <label className={labelCls}>Year</label>
                <select
                  className={`${fieldCls} cursor-pointer`}
                  value={yearlyYear}
                  onChange={(e) => setYearlyYear(Number(e.target.value))}
                >
                  {YEARS.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <DownloadButtons
            loading={isYearlyLoading}
            loadingFormat={yearlyLoadingFormat}
            onDownload={handleDownloadYearly}
          />
        </div>
      </div>
    </div>
  );
}
