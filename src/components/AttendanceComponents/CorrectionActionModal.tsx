import { useState } from "react";
import dayjs from "dayjs";
import { X, CheckCircle, XCircle, Clock, MapPin } from "lucide-react";
import { useCorrectionAction } from "@/hooks/useAttendanceCorrection";

interface Props {
  correction: any;
  onClose: () => void;
}

const CorrectionActionModal = ({ correction, onClose }: Props) => {
  const [approvedTime, setApprovedTime] = useState(correction?.requestedTime?.slice(0, 5) ?? "");
  const [comment, setComment] = useState("");
  const [useEmployeeTime, setUseEmployeeTime] = useState(true);

  const { mutate: action, isPending } = useCorrectionAction(onClose);

  const handleSubmit = (status: "APPROVED" | "REJECTED") => {
    action({
      correctionId: correction.id,
      status,
      approverComment: comment.trim() || undefined,
      approvedTime: status === "APPROVED" && !useEmployeeTime ? approvedTime : undefined,
    });
  };

  const typeLabel = correction?.type === "CLOCK_IN" ? "Clock in" : "Clock out";
  const statusColor: Record<string, string> = {
    PENDING: "bg-amber-50 text-amber-600 border-amber-100",
    APPROVED: "bg-emerald-50 text-emerald-600 border-emerald-100",
    REJECTED: "bg-rose-50 text-rose-600 border-rose-100",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/40 backdrop-blur-sm p-0 sm:p-4">
      <div className="absolute inset-0 -z-10" onClick={onClose} />

      <div className="bg-white rounded-t-2xl sm:rounded-xl w-full max-w-md shadow-2xl border border-slate-200 flex flex-col max-h-[92vh] sm:max-h-[85vh]">

        {/* Drag handle (mobile only) */}
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mt-3 mb-1 sm:hidden shrink-0" />

        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 shrink-0">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Correction request
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Review and take action</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-3 space-y-3">

          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "Employee", value: correction?.employee?.name ?? "—" },
              { label: "Date", value: correction?.date ?? "—" },
              { label: "Type", value: typeLabel },
              { label: "Req. Time", value: correction?.requestedTime?.slice(0, 5) ?? "—" },
              { label: "Applied At", value: correction?.createdAt ? dayjs(correction.createdAt).format("DD MMM YYYY, hh:mm A") : "—" },
            ].map((r) => (
              <div key={r.label} className="bg-slate-50 rounded-lg px-3 py-2">
                <p className="text-[10px] font-medium text-slate-400 uppercase tracking-wide mb-0.5">{r.label}</p>
                <p className="text-xs font-semibold text-slate-800 break-words">{r.value}</p>
              </div>
            ))}

            {/* Status — separate cell to avoid mixed JSX/string in array */}
            <div className="bg-slate-50 rounded-lg px-3 py-2">
              <p className="text-[10px] font-medium text-slate-400 uppercase tracking-wide mb-0.5">Status</p>
              <span className={`inline-block text-[10px] font-semibold px-2.5 py-0.5 rounded-full border uppercase tracking-wide ${statusColor[correction?.status] ?? ""}`}>
                {correction?.status}
              </span>
            </div>
          </div>

          <div className="bg-slate-50 rounded-lg px-3 py-2">
            <p className="text-[10px] font-medium text-slate-400 uppercase tracking-wide mb-0.5">Reason</p>
            <p className="text-xs text-slate-700 leading-relaxed break-words">{correction?.reason ?? "—"}</p>
          </div>

          {/* Daily task update (clock-out corrections only) */}
          {correction?.dailyUpdate && (
            <div className="bg-slate-50 rounded-lg px-3 py-2">
              <p className="text-[10px] font-medium text-slate-400 uppercase tracking-wide mb-0.5">Today’s task update</p>
              <p className="text-xs text-slate-700 leading-relaxed break-words whitespace-pre-wrap">{correction.dailyUpdate}</p>
            </div>
          )}

          {correction?.exactLocationAddress && (
            <div className="bg-blue-50 rounded-lg px-3 py-2 flex items-start gap-2">
              <MapPin size={12} className="text-blue-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-[10px] font-medium text-blue-400 uppercase tracking-wide mb-0.5">Location</p>
                <p className="text-xs text-blue-800 leading-relaxed break-words">{correction.exactLocationAddress}</p>
              </div>
            </div>
          )}

          {/* Action controls — only when PENDING */}
          {correction?.status === "PENDING" && (
            <div className="space-y-2.5 pt-2 border-t border-slate-100">
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-slate-300 accent-blue-600 shrink-0"
                    checked={!useEmployeeTime}
                    onChange={() => setUseEmployeeTime((v) => !v)}
                  />
                  <span className="text-xs font-medium text-slate-600 select-none">Override with a different time</span>
                </label>
                {!useEmployeeTime && (
                  <div className="flex items-center gap-2 mt-2 pl-6">
                    <Clock size={14} className="text-slate-400" />
                    <input
                      type="time"
                      value={approvedTime}
                      onChange={(e) => setApprovedTime(e.target.value)}
                      className="border border-slate-300 rounded-lg px-3 py-1.5 text-sm font-mono text-slate-700 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="text-xs font-medium text-slate-600 block mb-1.5">
                  Comment <span className="text-slate-400 font-normal">(optional)</span>
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={2}
                  placeholder="Add a note for the employee…"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 resize-none"
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer — fixed, only when PENDING */}
        {correction?.status === "PENDING" && (
          <div className="flex gap-3 px-5 py-3 border-t border-slate-200 shrink-0">
            <button
              onClick={() => handleSubmit("APPROVED")}
              disabled={isPending}
              className="flex-1 h-10 flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg transition disabled:opacity-50 cursor-pointer"
            >
              <CheckCircle size={14} />
              Approve
            </button>
            <button
              onClick={() => handleSubmit("REJECTED")}
              disabled={isPending}
              className="flex-1 h-10 flex items-center justify-center gap-1.5 bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold rounded-lg transition disabled:opacity-50 cursor-pointer"
            >
              <XCircle size={14} />
              Reject
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CorrectionActionModal;