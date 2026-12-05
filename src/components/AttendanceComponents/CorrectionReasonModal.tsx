import dayjs from "dayjs";
import { X, Calendar, MapPin, CalendarClock } from "lucide-react";

interface Props {
  correction: any;
  typeBadgeClass: string;
  statusBadgeClass: string;
  onClose: () => void;
}

const CorrectionReasonModal = ({
  correction,
  typeBadgeClass,
  statusBadgeClass,
  onClose,
}: Props) => {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/40 backdrop-blur-sm p-0 sm:p-4">
      <div className="absolute inset-0 -z-10" onClick={onClose} />

      <div className="bg-white rounded-t-2xl sm:rounded-xl w-full max-w-lg shadow-2xl border border-slate-200 flex flex-col max-h-[92vh] sm:max-h-[85vh]">
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mt-3 mb-1 sm:hidden shrink-0" />

        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 shrink-0">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              {correction.employee?.name ?? "Correction request"}
            </h3>
            <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
              <Calendar size={12} />
              <span>{correction.date}</span>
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
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border uppercase tracking-wide ${typeBadgeClass}`}
            >
              {correction.type === "CLOCK_IN" ? "Clock in" : "Clock out"}
            </span>
            <span
              className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border uppercase tracking-wide ${statusBadgeClass}`}
            >
              {correction.status}
            </span>
            <span className="text-xs text-slate-500">
              Requested time{" "}
              <span className="font-mono font-semibold text-slate-700">
                {correction.requestedTime?.slice(0, 5) ?? "—"}
              </span>
            </span>
          </div>

          <div>
            <label className="text-xs font-medium text-slate-500 block mb-1.5">
              Reason
            </label>
            <div className="text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-lg p-3 whitespace-pre-wrap break-words">
              {correction.reason || "—"}
            </div>
          </div>

          {correction.exactLocationAddress && (
            <div className="flex items-start gap-2 text-sm text-slate-600 bg-blue-50 border border-blue-100 rounded-lg p-3">
              <MapPin size={14} className="text-blue-500 shrink-0 mt-0.5" />
              <span className="break-words">{correction.exactLocationAddress}</span>
            </div>
          )}

          {correction.createdAt && (
            <p className="flex items-center gap-1.5 text-xs text-slate-400">
              <CalendarClock size={12} />
              Applied on{" "}
              <span className="font-medium text-slate-600">
                {dayjs(correction.createdAt).format("DD MMM YYYY, hh:mm A")}
              </span>
            </p>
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

export default CorrectionReasonModal;
