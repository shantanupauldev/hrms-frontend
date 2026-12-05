import { useState } from "react";
import { X, CheckCircle2 } from "lucide-react";
import { useCorrectionPolicy } from "@/hooks/useAttendanceCorrection";
import FormattedTextarea from "@/components/ui/FormattedTextarea";

interface Props {
  isPending: boolean;
  onClose: () => void;
  onSubmit: (dailyUpdate: string) => void;
}

const WfhTaskModal = ({ isPending, onClose, onSubmit }: Props) => {
  const { data: policy } = useCorrectionPolicy();
  const minDailyUpdateLength = policy?.minDailyUpdateLength ?? 100;

  const [dailyUpdate, setDailyUpdate] = useState("");
  const isTooShort = dailyUpdate.trim().length < minDailyUpdateLength;

  const handleSubmit = () => {
    if (isTooShort || isPending) return;
    onSubmit(dailyUpdate.trim());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/40 backdrop-blur-sm p-0 sm:p-4">
      <div className="absolute inset-0 -z-10" onClick={onClose} />

      <div className="bg-white rounded-t-2xl sm:rounded-xl w-full max-w-md shadow-2xl border border-slate-200 flex flex-col max-h-[92vh] sm:max-h-[85vh]">
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mt-3 mb-1 sm:hidden shrink-0" />

        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 shrink-0">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Submit today’s task
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Marks your attendance as Present
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          <label className="text-xs font-medium text-slate-600 block mb-1.5">
            What did you work on today?
          </label>
          <FormattedTextarea
            value={dailyUpdate}
            onChange={setDailyUpdate}
            rows={5}
            autoFocus
            placeholder={`Summarize the tasks you worked on today… (minimum ${minDailyUpdateLength} characters)`}
          />
          <p className={`text-[11px] font-medium mt-1 ${isTooShort ? "text-rose-600" : "text-emerald-600"}`}>
            {dailyUpdate.trim().length}/{minDailyUpdateLength} characters minimum
          </p>
        </div>

        <div className="flex gap-3 px-5 py-3 border-t border-slate-200 shrink-0">
          <button
            onClick={onClose}
            className="flex-1 h-10 flex items-center justify-center text-sm font-medium rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={isTooShort || isPending}
            className="flex-1 h-10 flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg transition disabled:opacity-50 cursor-pointer"
          >
            <CheckCircle2 size={14} />
            {isPending ? "Submitting…" : "Submit task"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default WfhTaskModal;
