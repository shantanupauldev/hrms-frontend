import Spinner from "@/components/ui/Spinner";
import { useAuthStore } from "@/components/store/auth.store";
import { hasRole } from "@/utils/roleAccess";
import { useSelfEmpDetails } from "@/hooks/useEmp";
import { useCancelLeave, useGetMyAllleave } from "@/hooks/useLeave";
import LeaveReasonModal from "./LeaveReasonModal";
import {
  History,
  Calendar,
  XCircle,
  MessageSquare,
  UserCheck,
  ChevronRight,
  Clock,
  Search,
} from "lucide-react";
import { useEffect, useState } from "react";

const halfDayLabel = (period?: string | null) => {
  if (period === "FIRST_HALF") return "1st half";
  if (period === "SECOND_HALF") return "2nd half";
  return null;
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
    case "CANCELLED":
      return `${base} bg-slate-100 text-slate-500 border-slate-200`;
    default:
      return `${base} bg-slate-100 text-slate-500 border-slate-200`;
  }
};

const leaveTypeBadge = (type: string) => {
  const base =
    "px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wide border";
  switch (type) {
    case "PAID_LEAVE":
      return `${base} bg-blue-50 text-blue-600 border-blue-100`;
    case "SICK_LEAVE":
      return `${base} bg-emerald-50 text-emerald-600 border-emerald-100`;
    case "WORK_FROM_HOME":
      return `${base} bg-sky-50 text-sky-600 border-sky-100`;
    default:
      return `${base} bg-slate-100 text-slate-500 border-slate-200`;
  }
};

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const MyAllLeaves = () => {
  const { data: emp, isLoading: empLoading } = useSelfEmpDetails();
  const empId = emp?.employee?.id;

  const storedRoles = useAuthStore((s) => s.user?.roles) ?? [];
  const isAdmin = hasRole(storedRoles as any, ["SUPER_ADMIN", "ADMIN", "HR"]);

  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [page, setPage] = useState(1);
  const [selectedLeave, setSelectedLeave] = useState<any>(null);
  const limit = 10;

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchTerm), 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const { data, isLoading } = useGetMyAllleave({
    empid: empId,
    page,
    limit,
    search: debouncedSearch,
    status: statusFilter,
  });

  const { mutate: cancelLeave, isPending } = useCancelLeave();

  const handleCancel = (id: number) => {
    if (!confirm("Cancel this leave application?")) return;
    cancelLeave(id);
  };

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

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <History size={18} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              My leave applications
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {data?.total ?? 0} total request{data?.total === 1 ? "" : "s"}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-full sm:w-60">
            <Search
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              size={13}
            />
            <input
              type="text"
              placeholder="Search leaves…"
              className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setPage(1);
              }}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
          >
            <option value="ALL">All statuses</option>
            <option value="PENDING">Pending</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="hidden xl:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              {["Request", "Period", "Days", "Status", "Reason & notes"].map(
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
              <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-right">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {isLoading || empLoading ? (
              <tr>
                <td colSpan={6} className="py-12">
                  <Spinner />
                </td>
              </tr>
            ) : !data?.data?.length ? (
              <tr>
                <td colSpan={6} className="py-16 text-center">
                  <Clock className="mx-auto text-slate-300 mb-3" size={32} />
                  <p className="text-sm font-medium text-slate-500">
                    No leave records found
                  </p>
                </td>
              </tr>
            ) : (
              (data?.data || []).map((leave: any) => (
                <tr
                  key={leave.id}
                  className="hover:bg-slate-50/80 transition-colors"
                >
                  <td className="px-6 py-3">
                    <div className="space-y-1.5">
                      <p className="font-semibold text-slate-800 text-xs uppercase tracking-tight">
                        {leave.leaveLabel || leave.leaveType.replace("_", " ")}
                      </p>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={leaveTypeBadge(leave.leaveType)}>
                          {leave.leaveType}
                        </span>
                        {halfDayLabel(leave.halfDayPeriod) && (
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wide border bg-violet-50 text-violet-600 border-violet-100">
                            {halfDayLabel(leave.halfDayPeriod)}
                          </span>
                        )}
                        <span className="text-[10px] font-mono text-slate-400">
                          #{String(leave.id).slice(-4)}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2 text-slate-600 text-xs">
                      <Calendar size={14} className="text-slate-300" />
                      <span>{formatDate(leave.startDate)}</span>
                      <ChevronRight size={12} className="text-slate-300" />
                      <span>{formatDate(leave.endDate)}</span>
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

                  <td className="px-6 py-3 max-w-60">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-slate-500 text-[11px]">
                        <MessageSquare
                          size={14}
                          className="shrink-0 text-slate-300"
                        />
                        <span className="truncate">{leave.reason}</span>
                        <button
                          onClick={() => setSelectedLeave(leave)}
                          className="shrink-0 font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
                        >
                          Read more
                        </button>
                      </div>

                      {leave.approverComment && (
                        <div className="flex items-start gap-2 text-blue-600 text-[10px] font-medium bg-blue-50 p-2 rounded-lg border border-blue-100">
                          <UserCheck size={14} className="shrink-0" />
                          <span>{leave.approverComment}</span>
                        </div>
                      )}

                      {formatApprovalMeta(leave) && (
                        <p className="text-[10px] text-slate-400 font-medium">
                          {formatApprovalMeta(leave)}
                        </p>
                      )}
                    </div>
                  </td>

                  <td className="px-6 py-3 text-right">
                    {(leave.status === "PENDING" ||
                      (leave.status === "APPROVED" && isAdmin)) && (
                        <button
                          onClick={() => handleCancel(leave.id)}
                          disabled={isPending}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer disabled:opacity-30"
                          aria-label="Cancel leave"
                        >
                          <XCircle size={16} />
                        </button>
                      )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="xl:hidden p-4 space-y-4">
        {(data?.data || []).map((leave: any) => (
          <div
            key={leave.id}
            className="bg-white border border-slate-200 rounded-xl p-4"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="space-y-1">
                <h4 className="font-semibold text-slate-900 text-xs uppercase tracking-tight">
                  {leave.leaveLabel}
                </h4>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={leaveTypeBadge(leave.leaveType)}>
                    {leave.leaveType}
                  </span>
                  {halfDayLabel(leave.halfDayPeriod) && (
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wide border bg-violet-50 text-violet-600 border-violet-100">
                      {halfDayLabel(leave.halfDayPeriod)}
                    </span>
                  )}
                  <span className="text-[10px] font-mono text-slate-400">
                    #{String(leave.id).slice(-4)}
                  </span>
                </div>
              </div>
              <span className={statusBadge(leave.status)}>{leave.status}</span>
            </div>

            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 space-y-2 mb-4">
              <div className="flex justify-between text-[11px]">
                <span className="font-medium text-slate-400">Duration</span>
                <span className="font-medium text-slate-700">
                  {formatDate(leave.startDate)} – {formatDate(leave.endDate)}
                </span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="font-medium text-slate-400">Total days</span>
                <span className="font-bold text-slate-900">
                  {leave.totalDays}
                </span>
              </div>
            </div>

            {formatApprovalMeta(leave) && (
              <p className="text-[10px] text-slate-400 font-medium mb-2">
                {formatApprovalMeta(leave)}
              </p>
            )}

            <div className="flex items-center gap-2 mb-3">
              <div className="flex-1 text-[11px] text-slate-500 italic line-clamp-1">
                “{leave.reason}”
              </div>
              <button
                onClick={() => setSelectedLeave(leave)}
                className="shrink-0 text-[11px] font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
              >
                Read more
              </button>
            </div>

            <div className="flex justify-end items-center gap-4">
              {(leave.status === "PENDING" ||
                (leave.status === "APPROVED" && isAdmin)) && (
                  <button
                    onClick={() => handleCancel(leave.id)}
                    disabled={isPending}
                    className="p-2 bg-rose-50 text-rose-500 border border-rose-100 rounded-lg cursor-pointer active:bg-rose-100"
                    aria-label="Cancel leave"
                  >
                    <XCircle size={16} />
                  </button>
                )}
            </div>
          </div>
        ))}
      </div>

      <div className="px-6 py-3 border-t border-slate-200 bg-slate-50/60 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-slate-500">
          Page {data?.page || 1} of {data?.totalPages || 1} · {data?.total || 0}{" "}
          total
        </p>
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

export default MyAllLeaves;
