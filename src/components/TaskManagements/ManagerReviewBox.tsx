import React from "react";
import { useForm } from "react-hook-form";
import { useManagerReview } from "@/hooks/useTask";
import { 
  ShieldCheck, 
  Code2, 
  UserCheck, 
  BookOpen, 
  Bug, 
  MessageSquare, 
  Send, 
  Loader2 
} from "lucide-react";

type Form = {
  codingStructure: number;
  instructionFollow: number;
  techKnowledge: number;
  numberOfIssues: number;
  comment: string;
};

const ManagerReviewBox = ({ taskId }: { taskId: number }) => {
  const { mutate, isPending } = useManagerReview();

  const { register, handleSubmit, reset } = useForm<Form>();

  const submit = (data: Form) => {
    mutate(
      {
        taskId,
        payload: {
          ...data,
          // Ensure numbers are sent correctly
          codingStructure: Number(data.codingStructure),
          instructionFollow: Number(data.instructionFollow),
          techKnowledge: Number(data.techKnowledge),
          numberOfIssues: Number(data.numberOfIssues),
        },
      },
      {
        onSuccess: () => reset(),
      }
    );
  };

  return (
    <div className="mt-8 bg-white border border-indigo-100 rounded-lg overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="px-5 py-3 border-b border-indigo-50 bg-indigo-50/30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg text-white shadow-sm">
            <ShieldCheck size={16} />
          </div>
          <div>
            <h4 className="text-[11px] font-semibold uppercase text-slate-800 tracking-widest leading-none">
              Quality Audit Review
            </h4>
            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tight mt-1">
              Final manager evaluation & performance score
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(submit)} className="p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          <div className="space-y-1.5">
            <MetricLabel text="Coding Structure" icon={<Code2 size={12} />} />
            <input
              type="number"
              min="1"
              max="5"
              placeholder="Score (1-5)"
              {...register("codingStructure", { required: true, min: 1, max: 5 })}
              className="review-input"
            />
          </div>

          <div className="space-y-1.5">
            <MetricLabel text="Policy Adherence" icon={<UserCheck size={12} />} />
            <input
              type="number"
              min="1"
              max="5"
              placeholder="Score (1-5)"
              {...register("instructionFollow", { required: true, min: 1, max: 5 })}
              className="review-input"
            />
          </div>

          <div className="space-y-1.5">
            <MetricLabel text="Technical Proficiency" icon={<BookOpen size={12} />} />
            <input
              type="number"
              min="1"
              max="5"
              placeholder="Score (1-5)"
              {...register("techKnowledge", { required: true, min: 1, max: 5 })}
              className="review-input"
            />
          </div>

          <div className="space-y-1.5">
            <MetricLabel text="Identified Defects" icon={<Bug size={12} />} />
            <input
              type="number"
              placeholder="Count of issues"
              {...register("numberOfIssues")}
              className="review-input"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <MetricLabel text="Executive Summary" icon={<MessageSquare size={12} />} />
          <textarea
            rows={3}
            placeholder="Detailed assessment of the deliverable..."
            {...register("comment")}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-xs font-medium text-slate-700 outline-none focus:bg-white focus:ring-2 focus:ring-indigo-100 transition-all placeholder:text-slate-400"
          />
        </div>

        <button
          disabled={isPending}
          className="
            w-full flex items-center justify-center gap-3 
            bg-blue-600 text-white py-3.5 
            rounded-lg text-[10px] font-semibold 
            uppercase tracking-wide shadow-lg 
            hover:bg-indigo-600 transition-all 
            active:scale-[0.98] disabled:opacity-30 
            cursor-pointer
          "
        >
          {isPending ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <>
              Finalize Audit & Submit Review <Send size={14} />
            </>
          )}
        </button>
      </form>

      <style>{`
        .review-input {
          width: 100%;
          background-color: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 0.125rem;
          padding: 0.625rem 1rem;
          font-size: 0.75rem;
          font-weight: 700;
          color: #334155;
          outline: none;
          transition: all 0.2s;
        }
        .review-input:focus {
          background-color: white;
          border-color: #6366f1;
          box-shadow: 0 0 0 4px #e0e7ff;
        }
      `}</style>
    </div>
  );
};

const MetricLabel = ({ text, icon }: { text: string; icon: React.ReactNode }) => (
  <label className="flex items-center gap-2 text-[9px] font-semibold uppercase text-slate-400 tracking-widest leading-none">
    <span className="text-indigo-400">{icon}</span> {text}
  </label>
);

export default ManagerReviewBox;