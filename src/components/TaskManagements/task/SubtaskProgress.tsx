import { getSubtaskStats } from "./utils";
import { Target, CheckCircle2 } from "lucide-react";

const SubtaskProgress = ({ subtasks }: any) => {
  const { total, done, percent } = getSubtaskStats(subtasks);

  return (
    <div className="mt-6 animate-in fade-in slide-in-from-top-1 duration-500">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <Target size={12} className="text-slate-400" />
          <span className="text-[10px] font-semibold uppercase text-slate-500 tracking-widest">
            Execution Index
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-bold text-slate-900">
            {done} <span className="text-slate-300">/</span> {total}
          </span>
          {percent === 100 && (
            <CheckCircle2 size={12} className="text-emerald-500 animate-pulse" />
          )}
        </div>
      </div>

      <div className="relative h-1.5 w-full bg-slate-100 rounded-lg overflow-hidden border border-slate-200/50">
        <div
          className={`h-full transition-all duration-1000 ease-out rounded-lg shadow-[0_0_8px_rgba(79,70,229,0.2)] ${
            percent === 100 ? "bg-emerald-500" : "bg-indigo-600"
          }`}
          style={{ width: `${percent}%` }}
        />
      </div>

      <div className="mt-1.5 flex justify-between items-center">
        <p className="text-[9px] font-bold text-slate-400 uppercase italic tracking-tight">
          {percent === 100 ? "Operational Success" : "Process in motion"}
        </p>
        <span className="text-[10px] font-semibold text-slate-400">
          {percent}%
        </span>
      </div>
    </div>
  );
};

export default SubtaskProgress;