import { useState } from "react";
import { usePostTaskComment } from "@/hooks/useTask";
import Spinner from "../ui/Spinner";
import { 
  MessageSquare, 
  ClockAlert, 
  Send, 
  History,
  ShieldCheck
} from "lucide-react";

const TaskCommentBox = ({ taskId }: { taskId: number }) => {
  const { mutate, isPending } = usePostTaskComment();

  const [comment, setComment] = useState("");
  const [delayReason, setDelayReason] = useState("");

  const handleSubmit = () => {
    if (!comment.trim()) return;

    mutate({
      taskId,
      payload: {
        comment,
        delayReason,
      },
    }, {
      onSuccess: () => {
        setComment("");
        setDelayReason("");
      }
    });
  };

  return (
    <div className="mt-8 bg-white border border-slate-200 rounded-lg overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-500">
      
      <div className="px-5 py-3 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 shrink-0 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shadow-sm">
            <MessageSquare size={16} />
          </div>
          <div>
            <h4 className="text-[11px] font-semibold uppercase text-slate-800 tracking-widest leading-none">
              Update History
            </h4>
            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tight mt-1">
              Add a note to task #{taskId}
            </p>
          </div>
        </div>
        <ShieldCheck size={14} className="text-slate-300" />
      </div>

      <div className="p-5 space-y-4">
        <div className="space-y-1.5">
          <label className="flex items-center gap-2 text-[9px] font-semibold uppercase text-slate-400 tracking-widest ml-1">
            <History size={10} className="text-blue-500" /> What's happening?
          </label>
          <textarea
            placeholder="Tell us what you've worked on or if the status has changed..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={3}
            className="
              w-full px-4 py-3 bg-slate-50 
              border border-slate-200 rounded-lg 
              text-xs font-medium text-slate-700 
              placeholder:text-slate-400 outline-none 
              focus:bg-white focus:ring-2 focus:ring-blue-100 
              focus:border-blue-500 transition-all resize-none
            "
          />
        </div>

        <div className="space-y-1.5">
          <label className="flex items-center gap-2 text-[9px] font-semibold uppercase text-slate-400 tracking-widest ml-1">
            <ClockAlert size={10} className="text-amber-500" /> Any roadblocks?
          </label>
          <input
            placeholder="Optional: Mention anything that's slowing you down"
            value={delayReason}
            onChange={(e) => setDelayReason(e.target.value)}
            className="
              w-full px-4 py-2.5 bg-slate-50 
              border border-slate-200 rounded-lg 
              text-xs font-bold text-slate-600 
              placeholder:font-normal placeholder:text-slate-400 
              outline-none focus:bg-white focus:ring-2 
              focus:ring-blue-100 focus:border-blue-500 transition-all
            "
          />
        </div>

        <div className="pt-2 flex items-center justify-between">
          <span className="text-[9px] font-bold text-slate-400 uppercase italic tracking-tight">
            * Once saved, these notes cannot be deleted
          </span>
          
          <button
            onClick={handleSubmit}
            disabled={isPending || !comment.trim()}
            className="
              flex items-center gap-3 px-8 py-3 
              bg-blue-600 text-white rounded-lg 
              text-[10px] font-semibold uppercase tracking-wide 
              shadow-lg hover:bg-blue-600 active:scale-95 
              disabled:opacity-20 disabled:grayscale transition-all
              cursor-pointer
            "
          >
            {isPending ? (
              <Spinner size="sm" />
            ) : (
              <>
                Save Update <Send size={14} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCommentBox;