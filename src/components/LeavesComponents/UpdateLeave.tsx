import { useState } from "react";
import Spinner from "../ui/Spinner";
import ErrorState from "../ui/ErrorState";
import { useEmployeesList } from "@/hooks/useEmployees";
import UpdateLeaveModal from "./UpdateLeaveModal";
import { useNavigate } from "@tanstack/react-router";
import { useLeaveBalanceSummary, useSyncAllBalances } from "@/hooks/useLeave";
import {
  CalendarClock,
  History,
  BadgeInfo,
  X,
  PieChart,
  Filter,
  RefreshCw,
  TrendingUp,
  List,
} from "lucide-react";

const EMPLOYEE_TYPES = [
  "PERMANENT",
  "CONTRACT",
  "INTERN",
  "PART TIME",
  "PROBATION",
];

const fieldCls =
  "w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";
const selectCls = `${fieldCls} cursor-pointer`;
const labelCls = "text-[11px] font-medium text-slate-500";

const LeaveBalanceCell = ({
  empId,
  onOpenSummary,
}: {
  empId: number;
  onOpenSummary: () => void;
}) => {
  const { data, isLoading } = useLeaveBalanceSummary(empId);

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 animate-pulse">
        <div className="h-4 w-12 bg-slate-100 rounded" />
      </div>
    );
  }

  return (
    <button
      onClick={onOpenSummary}
      className="group inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[11px] font-semibold border border-emerald-100 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition cursor-pointer"
    >
      {data?.summary?.remainingLeave ?? 0} days
      <BadgeInfo size={12} className="opacity-60 group-hover:opacity-100" />
    </button>
  );
};

const STAT_COLORS: Record<string, string> = {
  blue: "bg-blue-50 text-blue-700 border-blue-100",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
  amber: "bg-amber-50 text-amber-700 border-amber-100",
  rose: "bg-rose-50 text-rose-700 border-rose-100",
  purple: "bg-purple-50 text-purple-700 border-purple-100",
  slate: "bg-slate-50 text-slate-700 border-slate-200",
};

const SummaryStat = ({
  label,
  value,
  color,
}: {
  label: string;
  value: any;
  color: string;
}) => (
  <div className={`rounded-lg p-4 border ${STAT_COLORS[color]}`}>
    <p className="text-[11px] font-medium uppercase opacity-70 tracking-wide mb-1">
      {label}
    </p>
    <p className="text-2xl font-bold">{value}</p>
  </div>
);

const LeaveSummaryModal = ({
  empId,
  onClose,
}: {
  empId: number;
  onClose: () => void;
}) => {
  const { data, isLoading, isError } = useLeaveBalanceSummary(empId);
  if (isLoading) return <Spinner />;
  if (isError) return <ErrorState />;
  const { summary, employee } = data ?? {};
  return (
    <div
      className="fixed inset-0 bg-slate-900/40 z-50 flex items-center justify-center backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-slate-200 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <PieChart size={18} className="text-blue-600" />
            <h3 className="text-sm font-semibold text-slate-900">
              Leave quota analysis
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-5">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-11 w-11 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-semibold uppercase shrink-0">
              {employee?.name?.charAt(0) || "?"}
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 leading-tight">
                {employee?.name}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                {employee?.employeeCode}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <SummaryStat
              label="Assigned"
              value={summary?.totalAssignedLeave}
              color="blue"
            />
            <SummaryStat
              label="Carried forward"
              value={summary?.carriedForward}
              color="slate"
            />
            <SummaryStat
              label="Remaining"
              value={summary?.remainingLeave}
              color="emerald"
            />
            <SummaryStat
              label="Used"
              value={summary?.usedLeaveDays}
              color="rose"
            />
            <SummaryStat
              label="Pending"
              value={summary?.pendingLeaveDays}
              color="amber"
            />
            <SummaryStat
              label="Optional leave left"
              value={summary?.optionalLeave}
              color="purple"
            />
          </div>

          <div className="mt-4 flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/60 px-4 py-3 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span className="text-slate-500">Approved</span>
              <span className="font-semibold text-slate-800">
                {summary?.approvedRequests ?? 0}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              <span className="text-slate-500">Pending</span>
              <span className="font-semibold text-slate-800">
                {summary?.pendingRequests ?? 0}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
              <span className="text-slate-500">Rejected</span>
              <span className="font-semibold text-slate-800">
                {summary?.rejectedRequests ?? 0}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
              <span className="text-slate-500">Total</span>
              <span className="font-semibold text-slate-800">
                {summary?.totalRequests ?? 0}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full mt-5 h-10 rounded-lg text-sm font-semibold text-slate-600 border border-slate-200 hover:bg-slate-50 transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const UpdateLeave = () => {
  const navigate = useNavigate();
  const { mutate: syncBalances, isPending: isSyncing } = useSyncAllBalances();

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [employeeType, setEmployeeType] = useState("");
  const [employmentStatus, setEmploymentStatus] = useState("");
  const [joinFrom, setJoinFrom] = useState("");
  const [joinTo, setJoinTo] = useState("");
  const [page, setPage] = useState(1);
  const limit = 15;

  const [selectedEmp, setSelectedEmp] = useState<any>(null);
  const [summaryEmpId, setSummaryEmpId] = useState<number | null>(null);

  const { data, isLoading, isError } = useEmployeesList({
    page,
    limit,
    search: search || undefined,
    department: department || undefined,
    employeeType: employeeType || undefined,
    employmentStatus: employmentStatus || undefined,
    joinFrom: joinFrom || undefined,
    joinTo: joinTo || undefined,
  });

  const employees: any[] = data?.data ?? data ?? [];
  const total: number = data?.total ?? 0;
  const totalPages: number = data?.totalPages ?? Math.ceil(total / limit);

  const activeFilters = [
    search,
    department,
    employeeType,
    employmentStatus,
    joinFrom,
    joinTo,
  ].filter(Boolean);
  const hasActiveFilter = activeFilters.length > 0;

  const clearFilters = () => {
    setSearch("");
    setDepartment("");
    setEmployeeType("");
    setEmploymentStatus("");
    setJoinFrom("");
    setJoinTo("");
    setPage(1);
  };

  const onChange =
    (setter: (v: string) => void) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setter(e.target.value);
      setPage(1);
    };

  if (isError) return <ErrorState />;

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <CalendarClock size={18} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Employee leave directory
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Manage leave quotas and audit history
            </p>
          </div>
        </div>

        <button
          onClick={() => syncBalances()}
          disabled={isSyncing}
          className="inline-flex items-center gap-2 px-4 h-10 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          <RefreshCw size={14} className={isSyncing ? "animate-spin" : ""} />
          {isSyncing ? "Syncing…" : "Sync all balances"}
        </button>
      </div>

      <div className="p-4 border-b border-slate-100 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Filter size={13} className="text-slate-400" />
            Filters
            {hasActiveFilter && (
              <span className="ml-0.5 h-4 min-w-4 px-1 rounded-full bg-blue-600 text-white text-[10px] font-semibold flex items-center justify-center">
                {activeFilters.length}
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
            <input
              type="text"
              placeholder="Name or code…"
              value={search}
              onChange={onChange(setSearch)}
              className={fieldCls}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className={labelCls}>Department</label>
            <input
              type="text"
              placeholder="e.g. Tech"
              value={department}
              onChange={onChange(setDepartment)}
              className={fieldCls}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className={labelCls}>Employee type</label>
            <select
              value={employeeType}
              onChange={onChange(setEmployeeType)}
              className={selectCls}
            >
              <option value="">All types</option>
              {EMPLOYEE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className={labelCls}>Status</label>
            <select
              value={employmentStatus}
              onChange={onChange(setEmploymentStatus)}
              className={selectCls}
            >
              <option value="">All statuses</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className={labelCls}>Joined from</label>
            <input
              type="date"
              value={joinFrom}
              onChange={onChange(setJoinFrom)}
              className={fieldCls}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className={labelCls}>Joined to</label>
            <input
              type="date"
              value={joinTo}
              onChange={onChange(setJoinTo)}
              className={fieldCls}
            />
          </div>
        </div>

        {hasActiveFilter && (
          <div className="flex flex-wrap gap-2 pt-1">
            {search && (
              <Chip label={`“${search}”`} onRemove={() => { setSearch(""); setPage(1); }} />
            )}
            {department && (
              <Chip label={`Dept: ${department}`} onRemove={() => { setDepartment(""); setPage(1); }} />
            )}
            {employeeType && (
              <Chip label={employeeType} onRemove={() => { setEmployeeType(""); setPage(1); }} />
            )}
            {employmentStatus && (
              <Chip
                label={employmentStatus}
                color={employmentStatus === "Active" ? "green" : "red"}
                onRemove={() => { setEmploymentStatus(""); setPage(1); }}
              />
            )}
            {joinFrom && (
              <Chip label={`From: ${joinFrom}`} onRemove={() => { setJoinFrom(""); setPage(1); }} />
            )}
            {joinTo && (
              <Chip label={`To: ${joinTo}`} onRemove={() => { setJoinTo(""); setPage(1); }} />
            )}
          </div>
        )}
      </div>

      {isLoading && (
        <div className="flex justify-center py-16">
          <Spinner />
        </div>
      )}

      {!isLoading && (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                {["Code", "Employee", "Role & dept", "Balance"].map((h) => (
                  <th
                    key={h}
                    className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400"
                  >
                    {h}
                  </th>
                ))}
                <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-center">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {employees.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="py-16 text-center text-sm font-medium text-slate-500"
                  >
                    No employees found
                  </td>
                </tr>
              ) : (
                employees.map((emp: any) => (
                  <tr
                    key={emp.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="px-6 py-3 text-xs text-slate-500">
                      {emp.employeeCode}
                    </td>
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-semibold uppercase shrink-0">
                          {emp.user?.fullName?.charAt(0) || "?"}
                        </div>
                        <div>
                          <div className="font-semibold text-slate-800 text-sm">
                            {emp.user?.fullName}
                          </div>
                          <div className="text-xs text-slate-400">
                            {emp.officialEmail ?? emp.user?.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-3">
                      <div className="text-sm text-slate-700">
                        {emp.designation}
                      </div>
                      <div className="text-xs text-slate-400">
                        {emp.department}
                      </div>
                    </td>
                    <td className="px-6 py-3">
                      <LeaveBalanceCell
                        empId={emp.id}
                        onOpenSummary={() => setSummaryEmpId(emp.id)}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => setSelectedEmp(emp)}
                          title="Update quota"
                          aria-label="Update quota"
                          className="p-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition cursor-pointer"
                        >
                          <CalendarClock size={15} />
                        </button>
                        <button
                          onClick={() =>
                            navigate({ to: `/leave-history/${emp.id}` })
                          }
                          title="All leaves"
                          aria-label="All leaves"
                          className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-blue-600 transition cursor-pointer"
                        >
                          <List size={15} />
                        </button>
                        <button
                          onClick={() =>
                            navigate({ to: `/admin-history/${emp.id}` })
                          }
                          title="Approval history"
                          aria-label="Approval history"
                          className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-blue-600 transition cursor-pointer"
                        >
                          <History size={15} />
                        </button>
                        <button
                          onClick={() =>
                            navigate({
                              to: `/carry-forward-history/${emp.id}`,
                            })
                          }
                          title="Carry forward history"
                          aria-label="Carry forward history"
                          className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-blue-600 transition cursor-pointer"
                        >
                          <TrendingUp size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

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
            onClick={() => setPage((p) => Math.min(totalPages || 1, p + 1))}
            disabled={page >= (totalPages || 1)}
            className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
          >
            Next
          </button>
        </div>
      </div>

      {selectedEmp && (
        <div
          className="fixed inset-0 bg-slate-900/40 z-50 flex items-center justify-center backdrop-blur-sm p-4"
          onClick={() => setSelectedEmp(null)}
        >
          <div
            className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <UpdateLeaveModal
              emp={selectedEmp}
              onClose={() => setSelectedEmp(null)}
            />
          </div>
        </div>
      )}

      {summaryEmpId && (
        <LeaveSummaryModal
          empId={summaryEmpId}
          onClose={() => setSummaryEmpId(null)}
        />
      )}
    </div>
  );
};

function Chip({
  label,
  color = "blue",
  onRemove,
}: {
  label: string;
  color?: "blue" | "green" | "red";
  onRemove: () => void;
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    green: "bg-emerald-50 text-emerald-700 border-emerald-100",
    red: "bg-rose-50 text-rose-700 border-rose-100",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[10px] font-medium ${colors[color]}`}
    >
      {label}
      <button
        onClick={onRemove}
        className="hover:opacity-70 transition-opacity cursor-pointer"
      >
        <X size={10} />
      </button>
    </span>
  );
}

export default UpdateLeave;
