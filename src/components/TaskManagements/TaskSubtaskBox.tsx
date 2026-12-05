import React, { useState } from "react";
import { useCreateSubtask } from "@/hooks/useTask";
import { ListPlus, Target, Send, Loader2 } from "lucide-react";

const TaskSubtaskBox = ({ taskId }: { taskId: number }) => {
  const { mutate, isPending } = useCreateSubtask();
  const [title, setTitle] = useState("");

  const handleCreate = () => {
    if (!title.trim()) return;

    mutate({
      taskId,
      payload: { title },
    }, {
      onSuccess: () => setTitle("")
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isPending) {
      handleCreate();
    }
  };

  return (
    <div className="mt-8 bg-white border border-slate-200 rounded-lg overflow-hidden animate-in fade-in slide-in-from-top-2 duration-300">
      
      <div className="px-5 py-3 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 shrink-0 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shadow-sm">
            <ListPlus size={16} />
          </div>
          <div>
            <h4 className="text-[11px] font-semibold uppercase text-slate-800 tracking-widest leading-none">
              Subtask Delegation
            </h4>
            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tight mt-1">
              Breakdown operational scope
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 opacity-40">
           <Target size={12} className="text-slate-400" />
           <span className="text-[8px] font-semibold uppercase tracking-wide text-slate-500">Atomic Item</span>
        </div>
      </div>

      <div className="p-5 bg-white">
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <input
              value={title}
              onKeyDown={handleKeyDown}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Define actionable unit (e.g. Audit API Endpoints)"
              className="
                w-full
                pl-4 pr-4 py-3
                bg-slate-50
                border border-slate-200
                rounded-lg
                text-xs
                font-bold
                text-slate-700
                placeholder:font-normal
                placeholder:text-slate-400
                outline-none
                transition-all
                focus:bg-white
                focus:border-blue-500
                focus:ring-2
                focus:ring-blue-100
                cursor-pointer
              "
            />
          </div>

          <button
            disabled={isPending || !title.trim()}
            onClick={handleCreate}
            className="
              h-10.5
              px-6
              bg-slate-900
              text-white
              rounded-lg
              text-[10px]
              font-semibold
              uppercase
              tracking-wide
              shadow-lg
              hover:bg-blue-600
              active:scale-95
              disabled:opacity-20
              disabled:grayscale
              transition-all
              flex items-center gap-2
              cursor-pointer
            "
          >
            {isPending ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <>
                Add <Send size={12} />
              </>
            )}
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between">
            <div className="text-[9px] font-bold text-slate-400 uppercase italic">
              * Press Enter to quickly append
            </div>
            {title.length > 0 && (
                <div className="text-[9px] font-semibold text-blue-600 uppercase tracking-tight animate-pulse">
                    Drafting New subtasks...
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default TaskSubtaskBox;