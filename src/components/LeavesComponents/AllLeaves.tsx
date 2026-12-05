import { useState } from "react";
import Spinner from "../ui/Spinner";
import {
  useApplyAllLeaves,
  useCancelLeave,
  useDeleteLeave,
} from "@/hooks/useLeave";
import LeaveActionModal from "./LeaveActionModal";
import LeaveReasonModal from "./LeaveReasonModal";
import { useAuthStore } from "@/components/store/auth.store";
import { hasRole } from "@/utils/roleAccess";
import {
  Search,
  Calendar,
  MessageSquare,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Trash2,
} from "lucide-react";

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
    "inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide border whitespace-nowrap";
  switch (status) {
    case "APPROVED":
      return `${base} bg-emerald-50 text-emerald-600 border-emerald-100`;
    case "REJECTED":
      return `${base} bg-rose-50 text-rose-600 border-rose-100`;
    case "PARTIAL":
      return `${base} bg-violet-50 text-violet-600 border-violet-100`;
    case "CANCELLED":
      return `${base} bg-slate-100 text-slate-500 border-slate-200`;
    default:
      return `${base} bg-amber-50 text-amber-600 border-amber-100`;
  }
};

const actionSummary = (status: string) => {
  if (status === "CANCELLED") {
    return { label: "Leave cancelled", className: "text-slate-400" };
  }
  if (status === "REJECTED") {
    return { label: "Rejected", className: "text-rose-500" };
  }
  return { label: "Action taken", className: "text-emerald-600" };
};

const leaveTypeBadge = (type: string) => {
  const base =
    "inline-block px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wide border whitespace-nowrap";
  switch (type) {
    case "PAID_LEAVE":
      return `${base} bg-blue-50 text-blue-600 border-blue-100`;
    case "SICK_LEAVE":
      return `${base} bg-emerald-50 text-emerald-600 border-emerald-100`;
    case "WORK_FROM_HOME":
      return `${base} bg-sky-50 text-sky-600 border-sky-100`;
    case "OPTIONAL_LEAVE":
      return `${base} bg-teal-50 text-teal-600 border-teal-100`;
    default:
      return `${base} bg-slate-100 text-slate-500 border-slate-200`;
  }
};

const AllLeaves = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [page, setPage] = useState(1);
  const limit = 10;

  const { data, isLoading } = useApplyAllLeaves({
    page,
    limit,
    search: searchTerm,
    status: statusFilter,
  });
  const [selectedLeave, setSelectedLeave] = useState<any>(null);
  const [activeReason, setActiveReason] = useState<any>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [confirmCancelId, setConfirmCancelId] = useState<number | null>(null);

  const storedRoles = useAuthStore((s) => s.user?.roles) ?? [];
  const isAdmin = hasRole(storedRoles as any, ["SUPER_ADMIN", "ADMIN", "HR"]);
  const { mutate: deleteLeave, isPending: isDeleting } = useDeleteLeave();
  const { mutate: cancelLeave, isPending: isCancelling } = useCancelLeave();

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <ShieldCheck size={18} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Leave applications
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {data?.total ?? 0} request{data?.total === 1 ? "" : "s"} in the
              queue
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
              placeholder="Search employee or code…"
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
              {["Employee", "Leave", "Duration", "Days", "Status", "Reason"].map(
                (h, i) => (
                  <th
                    key={h}
                    className={`px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 ${
                      i === 3 || i === 4 ? "text-center" : ""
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
            {isLoading ? (
              <tr>
                <td colSpan={7} className="py-12">
                  <Spinner />
                </td>
              </tr>
            ) : !data?.data?.length ? (
              <tr>
                <td
                  colSpan={7}
                  className="py-16 text-center text-sm font-medium text-slate-500"
                >
                  No leave records found
                </td>
              </tr>
            ) : (
              (data?.data || []).map((leave: any) => (
                <tr
                  key={leave.id}
                  className="hover:bg-slate-50/80 transition-colors"
                >
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 shrink-0 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-semibold uppercase">
                        {leave.employee?.name?.charAt(0)?.toUpperCase() ?? "?"}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-800 text-sm truncate">
                          {leave.employee?.name}
                        </p>
                        <p className="text-xs text-slate-400 truncate">
                          {leave.employee?.employeeCode} ·{" "}
                          {leave.employee?.designation}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-3">
                    <div className="space-y-1.5">
                      <p className="font-medium text-slate-700 text-xs">
                        {leave.leaveLabel}
                      </p>
                      <span className={leaveTypeBadge(leave.leaveType)}>
                        {leave.leaveType.replaceAll("_", " ")}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2 text-slate-600 text-xs whitespace-nowrap">
                      <Calendar size={14} className="text-slate-300 shrink-0" />
                      <span>{leave.startDate}</span>
                      <ChevronRight
                        size={12}
                        className="text-slate-300 shrink-0"
                      />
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

                  <td className="px-6 py-3 max-w-56">
                    <div className="flex items-start gap-2 text-slate-500 text-[11px]">
                      <MessageSquare
                        size={14}
                        className="shrink-0 mt-0.5 text-slate-300"
                      />
                      <div className="min-w-0">
                        <p className="italic truncate" title={leave.reason}>
                          {leave.reason || "—"}
                        </p>
                        {leave.reason && (
                          <button
                            onClick={() => setActiveReason(leave)}
                            className="text-blue-600 font-medium not-italic text-[10px] mt-1 hover:underline cursor-pointer"
                          >
                            Read more
                          </button>
                        )}
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-3 text-right">
                    {leave.status === "PENDING" ? (
                      <button
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700 transition cursor-pointer"
                        onClick={() => setSelectedLeave(leave)}
                      >
                        Review
                      </button>
                    ) : (
                      <div className="flex flex-col items-end gap-1 w-52 ml-auto">
                        <div
                          className={`flex items-center justify-end gap-1.5 font-semibold text-[11px] uppercase whitespace-nowrap ${actionSummary(leave.status).className}`}
                        >
                          {leave.status === "CANCELLED" ||
                          leave.status === "REJECTED" ? (
                            <XCircle size={12} />
                          ) : (
                            <CheckCircle2 size={12} />
                          )}
                          {actionSummary(leave.status).label}
                        </div>
                        {formatApprovalMeta(leave) && (
                          <span className="text-[10px] text-slate-400 font-medium text-right leading-snug">
                            {formatApprovalMeta(leave)}
                          </span>
                        )}
                        {isAdmin && (
                          <div className="w-full border-t border-slate-100 mt-1.5 pt-2 flex flex-row flex-wrap items-center justify-end gap-x-4 gap-y-1.5 [&_button]:whitespace-nowrap">
                            {leave.status === "APPROVED" && (
                              confirmCancelId === leave.id ? (
                                <div className="flex items-center gap-1.5">
                                  <button
                                    onClick={() => {
                                      cancelLeave(leave.id);
                                      setConfirmCancelId(null);
                                    }}
                                    disabled={isCancelling}
                                    className="text-[10px] font-semibold text-slate-600 hover:text-slate-700 uppercase tracking-wide cursor-pointer disabled:opacity-50"
                                  >
                                    Confirm
                                  </button>
                                  <span className="text-slate-300 text-[10px]">|</span>
                                  <button
                                    onClick={() => setConfirmCancelId(null)}
                                    className="text-[10px] font-semibold text-slate-400 hover:text-slate-600 uppercase tracking-wide cursor-pointer"
                                  >
                                    Dismiss
                                  </button>
                                </div>
                              ) : (
                                <button
                                  onClick={() => setConfirmCancelId(leave.id)}
                                  title="Cancel leave"
                                  className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-500 hover:text-slate-700 transition cursor-pointer"
                                >
                                  <XCircle size={11} />
                                  Cancel Leave
                                </button>
                              )
                            )}
                            {confirmDeleteId === leave.id ? (
                              <div className="flex items-center gap-1.5">
                                <button
                                  onClick={() => {
                                    deleteLeave(leave.id);
                                    setConfirmDeleteId(null);
                                  }}
                                  disabled={isDeleting}
                                  className="text-[10px] font-semibold text-rose-600 hover:text-rose-700 uppercase tracking-wide cursor-pointer disabled:opacity-50"
                                >
                                  Confirm
                                </button>
                                <span className="text-slate-300 text-[10px]">|</span>
                                <button
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="text-[10px] font-semibold text-slate-400 hover:text-slate-600 uppercase tracking-wide cursor-pointer"
                                >
                                  Dismiss
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => setConfirmDeleteId(leave.id)}
                                title="Delete leave"
                                className="inline-flex items-center gap-1 text-[10px] font-medium text-rose-500 hover:text-rose-700 transition cursor-pointer"
                              >
                                <Trash2 size={11} />
                                Delete
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="xl:hidden p-4 space-y-4">
        {data?.data?.map((leave: any) => (
          <div
            key={leave.id}
            className="bg-white border border-slate-200 rounded-xl p-4"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-semibold uppercase shrink-0">
                  {leave.employee?.name?.charAt(0) || "?"}
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm">
                    {leave.employee?.name}
                  </h4>
                  <p className="text-xs text-slate-400">
                    {leave.employee?.employeeCode} · {leave.totalDays} days
                  </p>
                </div>
              </div>
              <span className={statusBadge(leave.status)}>{leave.status}</span>
            </div>

            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 space-y-2 mb-4">
              <div className="flex justify-between items-center text-[11px]">
                <span className="font-medium text-slate-400">Type</span>
                <span className="font-medium text-slate-700">
                  {leave.leaveLabel}
                </span>
              </div>
              <div className="flex justify-between items-center text-[11px]">
                <span className="font-medium text-slate-400">Period</span>
                <span className="font-medium text-slate-700">
                  {leave.startDate} – {leave.endDate}
                </span>
              </div>
              <div>
                <p className="truncate text-slate-600 text-xs" title={leave.reason}>
                  {leave.reason || "—"}
                </p>
                {leave.reason && (
                  <button
                    onClick={() => setActiveReason(leave)}
                    className="text-blue-600 font-medium text-[10px] mt-1 cursor-pointer"
                  >
                    Read more
                  </button>
                )}
              </div>
            </div>

            {leave.status === "PENDING" ? (
              <button
                className="w-full h-10 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition cursor-pointer"
                onClick={() => setSelectedLeave(leave)}
              >
                Review application
              </button>
            ) : (
              <div className="w-full py-2.5 bg-slate-50 border border-slate-100 text-slate-500 rounded-lg text-xs font-medium text-center space-y-1.5">
                <div className={actionSummary(leave.status).className}>
                  {actionSummary(leave.status).label}
                </div>
                {formatApprovalMeta(leave) && (
                  <div className="text-[10px] text-slate-400">
                    {formatApprovalMeta(leave)}
                  </div>
                )}
                {isAdmin && (
                  <div className="flex flex-col items-center gap-1.5 pt-1">
                    {leave.status === "APPROVED" && (
                      confirmCancelId === leave.id ? (
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => {
                              cancelLeave(leave.id);
                              setConfirmCancelId(null);
                            }}
                            disabled={isCancelling}
                            className="text-[10px] font-semibold text-slate-600 hover:text-slate-700 uppercase tracking-wide cursor-pointer disabled:opacity-50"
                          >
                            Confirm
                          </button>
                          <span className="text-slate-300 text-[10px]">|</span>
                          <button
                            onClick={() => setConfirmCancelId(null)}
                            className="text-[10px] font-semibold text-slate-400 hover:text-slate-600 uppercase tracking-wide cursor-pointer"
                          >
                            Dismiss
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setConfirmCancelId(leave.id)}
                          className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-500 hover:text-slate-700 transition cursor-pointer"
                        >
                          <XCircle size={11} />
                          Cancel leave
                        </button>
                      )
                    )}
                    {confirmDeleteId === leave.id ? (
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => {
                            deleteLeave(leave.id);
                            setConfirmDeleteId(null);
                          }}
                          disabled={isDeleting}
                          className="text-[10px] font-semibold text-rose-600 hover:text-rose-700 uppercase tracking-wide cursor-pointer disabled:opacity-50"
                        >
                          Confirm
                        </button>
                        <span className="text-slate-300 text-[10px]">|</span>
                        <button
                          onClick={() => setConfirmDeleteId(null)}
                          className="text-[10px] font-semibold text-slate-400 hover:text-slate-600 uppercase tracking-wide cursor-pointer"
                        >
                          Dismiss
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setConfirmDeleteId(leave.id)}
                        className="inline-flex items-center gap-1 text-[10px] font-medium text-rose-500 hover:text-rose-700 transition cursor-pointer"
                      >
                        <Trash2 size={11} />
                        Delete leave
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="px-6 py-3 bg-slate-50/60 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-slate-500">
          Page {data?.page ?? 1} of {data?.totalPages ?? 1} · {data?.total ?? 0}{" "}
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
        <LeaveActionModal
          leave={selectedLeave}
          onClose={() => setSelectedLeave(null)}
        />
      )}

      {activeReason && (
        <LeaveReasonModal
          leave={activeReason}
          statusBadgeClass={statusBadge(activeReason.status)}
          approvalMeta={formatApprovalMeta(activeReason)}
          onClose={() => setActiveReason(null)}
        />
      )}
    </div>
  );
};

export default AllLeaves;
