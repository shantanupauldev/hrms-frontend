import React from "react";
import { useUpdateTaskStatus } from "@/hooks/useTask";
import { 
  ChevronDown, 
  Activity, 
  Loader2, 
  ShieldCheck, 
  Layers 
} from "lucide-react";

const statuses = [
  "ASSIGNED",
  "ACCEPTED",
  "IN_PROGRESS",
  "REVIEW",
  "COMPLETED",
  "BLOCKED",
];

const TaskStatusUpdate = ({
  taskId,
  currentStatus,
}: {
  taskId: number;
  currentStatus: string;
}) => {
  const { mutate, isPending } = useUpdateTaskStatus();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    mutate({
      taskId,
      status: e.target.value,
    });
  };

  return (
    <div className="mt-8 bg-white border border-slate-200 rounded-lg overflow-hidden animate-in fade-in slide-in-from-top-1 duration-500">
      
      <div className="px-5 py-3 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 shrink-0 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shadow-sm">
            <Activity size={16} />
          </div>
          <div>
            <h4 className="text-[11px] font-semibold uppercase text-slate-800 tracking-widest leading-none">
              Status Controller
            </h4>
            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tight mt-1">
              Transition record state #TRK-{taskId}
            </p>
          </div>
        </div>
        {isPending ? (
          <Loader2 size={14} className="text-blue-500 animate-spin" />
        ) : (
          <ShieldCheck size={14} className="text-slate-300" />
        )}
      </div>

      <div className="p-5">
        <div className="relative group">
          <label className="flex items-center gap-2 text-[9px] font-semibold uppercase text-slate-400 tracking-widest mb-2 ml-1">
            <Layers size={10} className="text-blue-500" /> Target Pipeline State
          </label>
          
          <div className="relative">
            <select
              disabled={isPending}
              defaultValue={currentStatus}
              onChange={handleChange}
              className="
                w-full 
                appearance-none
                px-4 py-3
                bg-slate-50 
                border border-slate-200 
                rounded-lg 
                text-xs 
                font-semibold 
                uppercase
                tracking-tight
                text-slate-700 
                outline-none 
                transition-all 
                focus:bg-white 
                focus:ring-4 
                focus:ring-blue-50 
                focus:border-blue-500
                disabled:opacity-50
                cursor-pointer
              "
            >
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s.replace("_", " ")}
                </option>
              ))}
            </select>
            
            <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-400 group-hover:text-blue-500 transition-colors">
              <ChevronDown size={14} />
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-[9px] font-bold text-slate-400 uppercase italic tracking-tight">
            {isPending ? "Syncing with master records..." : "* State changes are logged instantly"}
          </p>
          <div className="flex items-center gap-1">
             <div className={`h-1.5 w-1.5 rounded-full ${isPending ? 'bg-blue-500 animate-pulse' : 'bg-emerald-500'}`} />
             <span className="text-[9px] font-semibold text-slate-400 uppercase">
                {isPending ? 'In Sync' : 'Stable'}
             </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskStatusUpdate;