import { useState } from "react";
import { Clock3, X, Zap, Target, Loader2 } from "lucide-react";

type Props = {
  open: boolean;
  taskTitle?: string;
  onClose: () => void;
  onSubmit: (estimatedTime: string) => void;
  isPending?: boolean;
};

export default function EstimatedTimeModal({
  open,
  taskTitle,
  onClose,
  onSubmit,
  isPending,
}: Props) {
  const [time, setTime] = useState("02:30");

  if (!open) return null;

  const presets = ["00:30", "01:00", "02:00", "04:00"];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-lg border border-slate-200 bg-white shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/50 p-5">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 shrink-0 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Clock3 size={18} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest leading-none">
                Time Projection
              </h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight mt-1 truncate max-w-50">
                {taskTitle || "Operational Task"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-800 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <div className="space-y-2">
            <label className="text-[9px] font-semibold uppercase text-slate-400 tracking-widest flex items-center gap-2">
              <Zap size={12} className="text-amber-500" /> Rapid Presets
            </label>
            <div className="grid grid-cols-4 gap-2">
              {presets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setTime(preset)}
                  className={`rounded-lg border py-2 text-[11px] font-semibold uppercase transition-all active:scale-95 cursor-pointer ${
                    time === preset
                      ? "border-blue-500 bg-blue-50 text-blue-700 shadow-sm"
                      : "border-slate-200 text-slate-500 hover:bg-slate-50"
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[9px] font-semibold uppercase text-slate-400 tracking-widest flex items-center gap-2">
              <Target size={12} className="text-blue-500" /> Manual Allocation (HH:MM)
            </label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 border-r border-slate-200 pr-3">
                <Clock3 size={14} />
              </div>
              <input
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="02:30"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-3.5 pl-14 pr-4 text-xs font-semibold text-slate-700 outline-none transition-all focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
              />
            </div>
            <p className="text-[9px] font-bold text-slate-400 uppercase italic">
              * Estimate accuracy affects performance audit scores
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/50 p-5">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-[10px] font-semibold uppercase tracking-wide text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            Cancel
          </button>
          
          <button
            type="button"
            disabled={isPending}
            onClick={() => onSubmit(time)}
            className="
              flex items-center gap-2
              rounded-lg 
              bg-slate-900 
              px-6 py-2.5 
              text-[10px] font-semibold 
              uppercase tracking-wide 
              text-white 
              shadow-lg shadow-slate-200
              hover:bg-blue-600 
              active:scale-[0.98]
              disabled:opacity-30 
              transition-all
              cursor-pointer
            "
          >
            {isPending ? (
              <>
                Initiating <Loader2 size={12} className="animate-spin" />
              </>
            ) : (
              "Initialize Session"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}