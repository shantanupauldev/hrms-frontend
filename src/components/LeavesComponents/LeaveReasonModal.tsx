import { X, Calendar, ChevronRight, MessageSquare } from "lucide-react";

interface Props {
  leave: any;
  statusBadgeClass: string;
  approvalMeta: string | null;
  onClose: () => void;
}

const halfDayLabel = (period?: string | null) => {
  if (period === "FIRST_HALF") return "1st half";
  if (period === "SECOND_HALF") return "2nd half";
  return null;
};

const LeaveReasonModal = ({ leave, statusBadgeClass, approvalMeta, onClose }: Props) => {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/40 backdrop-blur-sm p-0 sm:p-4">
      <div className="absolute inset-0 -z-10" onClick={onClose} />

      <div className="bg-white rounded-t-2xl sm:rounded-xl w-full max-w-lg shadow-2xl border border-slate-200 flex flex-col max-h-[92vh] sm:max-h-[85vh]">
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mt-3 mb-1 sm:hidden shrink-0" />

        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 shrink-0">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              {leave.leaveType?.replaceAll("_", " ")}
            </h3>
            <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
              <Calendar size={12} />
              <span>{leave.startDate}</span>
              <ChevronRight size={11} />
              <span>{leave.endDate}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="flex items-center gap-3">
            <span className={statusBadgeClass}>{leave.status}</span>
            <span className="text-sm text-slate-500">
              {leave.totalDays} day{leave.totalDays !== 1 ? "s" : ""}
            </span>
            {halfDayLabel(leave.halfDayPeriod) && (
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide border bg-violet-50 text-violet-600 border-violet-100">
                {halfDayLabel(leave.halfDayPeriod)}
              </span>
            )}
          </div>

          <div>
            <label className="text-xs font-medium text-slate-500 block mb-1.5">
              Reason
            </label>
            <div className="flex items-start gap-2 text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-lg p-3">
              <MessageSquare size={14} className="mt-0.5 shrink-0 text-slate-400" />
              <span className="whitespace-pre-wrap">{leave.reason}</span>
            </div>
          </div>

          {leave.approverComment && (
            <div>
              <label className="text-xs font-medium text-slate-500 block mb-1.5">
                Approver comment
              </label>
              <div className="text-sm font-medium text-blue-600 bg-blue-50 border border-blue-100 rounded-lg p-3 whitespace-pre-wrap">
                {leave.approverComment}
              </div>
            </div>
          )}

          {approvalMeta && (
            <p className="text-xs text-slate-400">{approvalMeta}</p>
          )}
        </div>

        <div className="px-4 py-3 border-t border-slate-200 shrink-0">
          <button
            onClick={onClose}
            className="w-full h-10 flex items-center justify-center text-sm font-medium rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default LeaveReasonModal;
