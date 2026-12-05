import Spinner from "@/components/ui/Spinner";
import ErrorState from "@/components/ui/ErrorState";
import { useAdminLeaveHistory } from "@/hooks/useLeave";
import { getRouteApi } from "@tanstack/react-router";
import LeaveReasonModal from "./LeaveReasonModal";

import {
  ArrowLeft,
  Calendar,
  ChevronRight,
  Clock,
  History,
  MessageSquare,
  User,
  CheckCircle2,
} from "lucide-react";

import { useState } from "react";

const routeApi = getRouteApi("/_pathlessLeaves/admin-history/$empId");

const LEAVE_TYPES = [
  "SICK_LEAVE",
  "PLANNED_LEAVE",
  "UNPLANNED_LEAVE",
  "CASUAL_LEAVE",
  "MATERNITY_LEAVE",
  "PATERNITY_LEAVE",
  "COMPENSATORY_OFF",
  "WORK_FROM_HOME",
  "OPTIONAL_LEAVE",
  "EVENT",
];

const formatLabel = (value: string) =>
  value
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());

const formatApprovalMeta = (leave: any) => {
  if (!leave.approvedBy || !leave.approvedAt) return null;
  const verb = leave.status === "REJECTED" ? "Rejected" : "Approved";
  const when = new Date(leave.approvedAt).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  return `${verb} by ${leave.approvedBy.name} · ${when}`;
};

const statusBadge = (status: string) => {
  const base =
    "px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide border";
  switch (status) {
    case "APPROVED":
      return `${base} bg-emerald-50 text-emerald-600 border-emerald-100`;
    case "PENDING":
      return `${base} bg-amber-50 text-amber-600 border-amber-100`;
    case "REJECTED":
      return `${base} bg-rose-50 text-rose-600 border-rose-100`;
    default:
      return `${base} bg-slate-100 text-slate-500 border-slate-200`;
  }
};

const SUMMARY_COLORS: Record<string, string> = {
  blue: "bg-blue-50 text-blue-600 border-blue-100",
  emerald: "bg-emerald-50 text-emerald-600 border-emerald-100",
  rose: "bg-rose-50 text-rose-600 border-rose-100",
  violet: "bg-violet-50 text-violet-600 border-violet-100",
  amber: "bg-amber-50 text-amber-600 border-amber-100",
  sky: "bg-sky-50 text-sky-600 border-sky-100",
  teal: "bg-teal-50 text-teal-600 border-teal-100",
  slate: "bg-slate-50 text-slate-500 border-slate-200",
};

const SummaryCard = ({
  label,
  value,
  icon,
  color,
}: {
  label: string;
  value: any;
  icon: React.ReactNode;
  color: string;
}) => (
  <div
    className={`rounded-xl border p-3 min-h-[5.5rem] flex flex-col justify-between transition-colors hover:border-slate-300 ${SUMMARY_COLORS[color]}`}
  >
    <div className="flex items-center gap-1.5 opacity-80">
      {icon}
      <span className="text-[10px] font-medium uppercase tracking-wide leading-tight">
        {label}
      </span>
    </div>
    <p className="text-xl font-bold leading-none">{value ?? 0}</p>
  </div>
);

const AllLeavehistory = () => {
  const empId = routeApi.useLoaderData();

  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [leaveType, setLeaveType] = useState("ALL");
  const [selectedLeave, setSelectedLeave] = useState<any>(null);

  const limit = 10;

  const { data, isLoading, isError } = useAdminLeaveHistory({
    empid: empId,
    page,
    limit,
    status: statusFilter,
    leaveType,
  });

  if (isLoading) return <Spinner />;
  if (isError) return <ErrorState />;

  const employee = data?.employee;
  const summary = data?.leaveSummary;
  const history = data?.history || [];

  return (
    <div className="max-w-5xl space-y-4">
      <button
        type="button"
        onClick={() => window.history.back()}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors cursor-pointer"
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-4">
        <div className="h-14 w-14 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
          <User size={22} />
        </div>
        <div className="min-w-0">
          <h1 className="text-lg font-bold text-slate-900 truncate">
            {employee?.name}
          </h1>
          <p className="text-sm text-slate-500 mt-0.5 truncate">
            {employee?.employeeCode} · {employee?.designation} ·{" "}
            {employee?.department}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <SummaryCard
          label="Remaining leave balance"
          value={summary?.remainingLeave}
          icon={<Clock size={13} />}
          color="emerald"
        />
        <SummaryCard
          label="Approved leaves"
          value={summary?.approvedRequests}
          icon={<CheckCircle2 size={13} />}
          color="blue"
        />
        <SummaryCard
          label="Total leaves taken"
          value={summary?.usedLeaveDays}
          icon={<History size={13} />}
          color="rose"
        />
        <SummaryCard
          label="Optional leave used"
          value={summary?.optionalLeaveUsed}
          icon={<CheckCircle2 size={13} />}
          color="sky"
        />
        <SummaryCard
          label="Optional leave remaining"
          value={summary?.optionalLeaveRemaining}
          icon={<Clock size={13} />}
          color="teal"
        />
        <SummaryCard
          label={`Working days${summary?.workingDaysMonthLabel ? ` (${summary.workingDaysMonthLabel})` : ""}`}
          value={summary?.workingDaysThisMonth}
          icon={<Calendar size={13} />}
          color="slate"
        />
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <History size={18} />
            </div>
            <h3 className="text-sm font-semibold text-slate-900">
              Leave history
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            <select
              value={leaveType}
              onChange={(e) => {
                setLeaveType(e.target.value);
                setPage(1);
              }}
              className="px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
            >
              <option value="ALL">All types</option>
              {LEAVE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {formatLabel(t)}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
            >
              <option value="ALL">All statuses</option>
              <option value="APPROVED">Approved</option>
              <option value="PENDING">Pending</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>
        </div>

        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                {["Type", "Duration", "Days", "Status", "Reason"].map(
                  (h, i) => (
                    <th
                      key={h}
                      className={`px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 ${
                        i === 2 || i === 3 ? "text-center" : ""
                      }`}
                    >
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {!history.length ? (
                <tr>
                  <td colSpan={5} className="py-16 text-center">
                    <Clock className="mx-auto text-slate-300 mb-3" size={28} />
                    <p className="text-sm font-medium text-slate-500">
                      No leave history found
                    </p>
                  </td>
                </tr>
              ) : (
                history.map((leave: any) => (
                  <tr
                    key={leave.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="px-6 py-3 font-medium text-slate-700 text-sm">
                      {leave.leaveType}
                    </td>

                    <td className="px-6 py-3">
                      <div className="flex items-center gap-2 text-xs text-slate-600">
                        <Calendar size={14} className="text-slate-300" />
                        <span>{leave.startDate}</span>
                        <ChevronRight size={12} className="text-slate-300" />
                        <span>{leave.endDate}</span>
                      </div>
                    </td>

                    <td className="px-6 py-3 text-center font-semibold text-slate-700">
                      {leave.totalDays}
                    </td>

                    <td className="px-6 py-3 text-center">
                      <span className={statusBadge(leave.status)}>
                        {leave.status}
                      </span>
                    </td>

                    <td className="px-6 py-3 max-w-72">
                      <div className="flex items-center gap-2 text-xs text-slate-600">
                        <MessageSquare
                          size={14}
                          className="shrink-0 text-slate-300"
                        />
                        <span className="truncate">{leave.reason}</span>
                        <button
                          onClick={() => setSelectedLeave(leave)}
                          className="shrink-0 text-[11px] font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
                        >
                          Read more
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="lg:hidden p-4 space-y-3">
          {!history.length ? (
            <div className="py-10 text-center">
              <Clock className="mx-auto text-slate-300 mb-3" size={28} />
              <p className="text-sm font-medium text-slate-500">
                No leave history found
              </p>
            </div>
          ) : (
            history.map((leave: any) => (
              <div
                key={leave.id}
                className="border border-slate-200 rounded-xl p-4 bg-white"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">
                      {leave.leaveType}
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {leave.startDate} – {leave.endDate}
                    </p>
                  </div>
                  <span className={statusBadge(leave.status)}>
                    {leave.status}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-medium text-slate-400">
                      Total days
                    </span>
                    <span className="font-semibold text-slate-800">
                      {leave.totalDays}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <MessageSquare size={14} className="shrink-0 text-slate-300" />
                    <span className="truncate">{leave.reason}</span>
                  </div>

                  <button
                    onClick={() => setSelectedLeave(leave)}
                    className="text-[11px] font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
                  >
                    Read more
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="px-6 py-3 bg-slate-50/60 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-slate-500">
            Page {data?.page || 1} of {data?.totalPages || 1}
          </span>

          <div className="flex items-center gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
            >
              Previous
            </button>

            <button
              disabled={!data?.totalPages || page >= data.totalPages}
              onClick={() => setPage((prev) => prev + 1)}
              className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {selectedLeave && (
        <LeaveReasonModal
          leave={selectedLeave}
          statusBadgeClass={statusBadge(selectedLeave.status)}
          approvalMeta={formatApprovalMeta(selectedLeave)}
          onClose={() => setSelectedLeave(null)}
        />
      )}
    </div>
  );
};

export default AllLeavehistory;
