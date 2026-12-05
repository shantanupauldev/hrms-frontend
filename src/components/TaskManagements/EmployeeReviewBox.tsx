import React from "react";
import { useForm } from "react-hook-form";
import { useEmployeeReview } from "@/hooks/useTask";
import { 
  Star, 
  HeartHandshake, 
  Lightbulb, 
  Send, 
  Loader2,
  GraduationCap
} from "lucide-react";

type Form = {
  techKnowledge: number;
  helpBehaviour: number;
  comment: string;
};

const EmployeeReviewBox = ({ taskId }: { taskId: number }) => {
  const { mutate, isPending } = useEmployeeReview();

  const { register, handleSubmit, reset } = useForm<Form>();

  const submit = (data: Form) => {
    mutate(
      {
        taskId,
        payload: {
          ...data,
          techKnowledge: Number(data.techKnowledge),
          helpBehaviour: Number(data.helpBehaviour),
        },
      },
      {
        onSuccess: () => reset(),
      }
    );
  };

  return (
    <div className="mt-8 bg-white border border-cyan-100 rounded-lg overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300">
      
      <div className="px-5 py-3 border-b border-cyan-50 bg-cyan-50/30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-cyan-600 p-2 rounded-lg text-white shadow-sm">
            <GraduationCap size={16} />
          </div>
          <div>
            <h4 className="text-[11px] font-semibold uppercase text-slate-800 tracking-widest leading-none">
              Self-Reflection & Review
            </h4>
            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tight mt-1">
              Share your experience and technical growth on this task
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(submit)} className="p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          <div className="space-y-1.5">
            <MetricLabel text="Skills Gained" icon={<Star size={12} />} />
            <input
              type="number"
              min="1"
              max="5"
              placeholder="Rating (1-5)"
              {...register("techKnowledge", { required: true, min: 1, max: 5 })}
              className="review-input"
            />
          </div>

          <div className="space-y-1.5">
            <MetricLabel text="Team Collaboration" icon={<HeartHandshake size={12} />} />
            <input
              type="number"
              min="1"
              max="5"
              placeholder="Rating (1-5)"
              {...register("helpBehaviour", { required: true, min: 1, max: 5 })}
              className="review-input"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <MetricLabel text="What I Learned" icon={<Lightbulb size={12} />} />
          <textarea
            rows={3}
            placeholder="Describe the key technical takeaways or challenges you faced..."
            {...register("comment")}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-xs font-medium text-slate-700 outline-none focus:bg-white focus:ring-2 focus:ring-cyan-100 transition-all placeholder:text-slate-400"
          />
        </div>

        <button
          disabled={isPending}
          className="
            w-full flex items-center justify-center gap-3 
            bg-blue-600 text-white py-3.5 
            rounded-lg text-[10px] font-semibold 
            uppercase tracking-wide shadow-lg 
            hover:bg-cyan-600 transition-all 
            active:scale-[0.98] disabled:opacity-30 
            cursor-pointer
          "
        >
          {isPending ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <>
              Submit My Review <Send size={14} />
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
          border-color: #0891b2;
          box-shadow: 0 0 0 4px #ecfeff;
        }
      `}</style>
    </div>
  );
};

const MetricLabel = ({ text, icon }: { text: string; icon: React.ReactNode }) => (
  <label className="flex items-center gap-2 text-[9px] font-semibold uppercase text-slate-400 tracking-widest leading-none">
    <span className="text-cyan-500">{icon}</span> {text}
  </label>
);

export default EmployeeReviewBox;