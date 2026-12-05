import Spinner from "../ui/Spinner";
import ErrorState from "../ui/ErrorState";
import { useMyTeamLeaves } from "@/hooks/useLeave";
import { getRouteApi } from "@tanstack/react-router";
import { useState } from "react";
import LeaveActionModal from "../LeavesComponents/LeaveActionModal";
import LeaveReasonModal from "../LeavesComponents/LeaveReasonModal";
import { ClipboardList, MessageSquare, Clock } from "lucide-react";

const routeApi = getRouteApi("/_pathlessMyTeam/my-team/$mngId");

const statusBadge = (status: string) => {
  const base =
    "px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide border";
  switch (status) {
    case "APPROVED":
      return `${base} bg-emerald-50 text-emerald-600 border-emerald-100`;
    case "REJECTED":
      return `${base} bg-rose-50 text-rose-600 border-rose-100`;
    case "PARTIAL":
      return `${base} bg-violet-50 text-violet-600 border-violet-100`;
    default:
      return `${base} bg-amber-50 text-amber-600 border-amber-100`;
  }
};

const halfDayLabel = (period?: string | null) => {
  if (period === "FIRST_HALF") return "1st half";
  if (period === "SECOND_HALF") return "2nd half";
  return null;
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

const MyTeamLeaves = () => {
  const mngId = routeApi.useLoaderData();
  const { data, isLoading, isError } = useMyTeamLeaves(mngId);

  const [selectedLeave, setSelectedLeave] = useState<any>(null);
  const [activeReason, setActiveReason] = useState<any>(null);

  if (isLoading) return <Spinner />;
  if (isError) return <ErrorState />;

  const leaves = Array.isArray(data) ? data : [];

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex items-center gap-2.5">
        <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
          <ClipboardList size={18} />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Team leave requests
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {leaves.length} request{leaves.length === 1 ? "" : "s"} from your
            direct reports
          </p>
        </div>
      </div>

      {leaves.length === 0 ? (
        <div className="py-16 text-center">
          <Clock className="mx-auto text-slate-300 mb-3" size={28} />
          <p className="text-sm font-medium text-slate-500">
            No leave records found for your team
          </p>
        </div>
      ) : (
        <>
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  {["Employee", "Leave", "Period", "Days", "Status", "Reason"].map(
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
                {leaves.map((leave: any) => (
                  <tr
                    key={leave.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-semibold uppercase shrink-0">
                          {leave.employee?.name?.charAt(0) || "?"}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-800 text-sm truncate">
                            {leave.employee?.name ?? "—"}
                          </p>
                          <p className="text-xs text-slate-400 truncate">
                            {leave.employee?.employeeCode} ·{" "}
                            {leave.employee?.designation}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-3">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wide border bg-blue-50 text-blue-600 border-blue-100">
                          {leave.leaveLabel ??
                            leave.leaveType?.replaceAll("_", " ")}
                        </span>
                        {halfDayLabel(leave.halfDayPeriod) && (
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wide border bg-violet-50 text-violet-600 border-violet-100">
                            {halfDayLabel(leave.halfDayPeriod)}
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="px-6 py-3 text-xs text-slate-600 whitespace-nowrap">
                      {leave.startDate}
                      {leave.startDate !== leave.endDate && (
                        <> → {leave.endDate}</>
                      )}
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
                      <div className="flex items-center gap-2 text-slate-500 text-[11px]">
                        <MessageSquare
                          size={14}
                          className="shrink-0 text-slate-300"
                        />
                        <span className="truncate">{leave.reason || "—"}</span>
                        {leave.reason && (
                          <button
                            onClick={() => setActiveReason(leave)}
                            className="shrink-0 font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
                          >
                            Read more
                          </button>
                        )}
                      </div>
                    </td>

                    <td className="px-6 py-3 text-right">
                      {leave.status === "PENDING" ? (
                        <button
                          onClick={() => setSelectedLeave(leave)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700 transition cursor-pointer"
                        >
                          Review
                        </button>
                      ) : (
                        <p className="text-[10px] text-slate-400 font-medium">
                          {formatApprovalMeta(leave) ?? "Action taken"}
                        </p>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="lg:hidden divide-y divide-slate-100">
            {leaves.map((leave: any) => (
              <div key={leave.id} className="p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-semibold uppercase shrink-0">
                      {leave.employee?.name?.charAt(0) || "?"}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-800 text-sm truncate">
                        {leave.employee?.name ?? "—"}
                      </p>
                      <p className="text-[11px] text-slate-400 truncate">
                        {leave.employee?.employeeCode} ·{" "}
                        {leave.employee?.designation}
                      </p>
                    </div>
                  </div>
                  <span className={`shrink-0 ${statusBadge(leave.status)}`}>
                    {leave.status}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wide border bg-blue-50 text-blue-600 border-blue-100">
                    {leave.leaveLabel ?? leave.leaveType?.replaceAll("_", " ")}
                  </span>
                  {halfDayLabel(leave.halfDayPeriod) && (
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wide border bg-violet-50 text-violet-600 border-violet-100">
                      {halfDayLabel(leave.halfDayPeriod)}
                    </span>
                  )}
                  <span className="text-[11px] text-slate-500">
                    {leave.totalDays} day{leave.totalDays !== 1 ? "s" : ""}
                  </span>
                </div>

                <p className="text-xs text-slate-600">
                  <span className="font-medium">{leave.startDate}</span>
                  {leave.startDate !== leave.endDate && (
                    <>
                      {" "}
                      → <span className="font-medium">{leave.endDate}</span>
                    </>
                  )}
                </p>

                <div className="flex items-center gap-2">
                  <div className="flex-1 text-[11px] text-slate-500 italic line-clamp-1">
                    “{leave.reason || "—"}”
                  </div>
                  {leave.reason && (
                    <button
                      onClick={() => setActiveReason(leave)}
                      className="shrink-0 text-[11px] font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
                    >
                      Read more
                    </button>
                  )}
                </div>

                {leave.status === "PENDING" ? (
                  <button
                    onClick={() => setSelectedLeave(leave)}
                    className="w-full h-10 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition cursor-pointer"
                  >
                    Review application
                  </button>
                ) : (
                  <p className="text-[11px] text-slate-400 text-center">
                    {formatApprovalMeta(leave) ?? "Action already taken"}
                  </p>
                )}
              </div>
            ))}
          </div>
        </>
      )}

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

export default MyTeamLeaves;
