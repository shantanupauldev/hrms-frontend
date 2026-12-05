import { useState } from "react";
import {
  useAcceptTask,
  useRejectTask,
  useDelayTask,
} from "@/hooks/useTask";
import Spinner from "../ui/Spinner";
import { 
  CheckCircle2, 
  XCircle, 
  Clock, 
  MessageSquare, 
  Calendar, 
  Zap, 
  Send 
} from "lucide-react";

const TaskActionPanel = ({ taskId }: { taskId: number }) => {
  const { mutate: accept, isPending: accepting } = useAcceptTask();
  const { mutate: reject, isPending: rejecting } = useRejectTask();
  const { mutate: delay, isPending: delaying } = useDelayTask();

  const [acceptComment, setAcceptComment] = useState("");
  const [rejectReason, setRejectReason] = useState("");
  const [delayReason, setDelayReason] = useState("");
  const [estimate, setEstimate] = useState("");

  return (
    <div className="mt-8 space-y-4">
      <div className="flex items-center gap-3 mb-2 px-1">
        <div className="h-9 w-9 shrink-0 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
          <Zap size={18} />
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase text-slate-800 tracking-widest leading-none">
            Operational Actions
          </h4>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight mt-1">
            Execute state changes and timeline adjustments
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <ActionCard
          title="Accept Assignment"
          desc="Initiate workflow and commit to delivery"
          icon={<CheckCircle2 size={16} className="text-emerald-500" />}
          border="border-emerald-100"
        >
          <div className="relative mt-3">
             <MessageSquare size={14} className="absolute left-3 top-3 text-slate-300" />
             <textarea
                placeholder="Operational notes (optional)..."
                value={acceptComment}
                onChange={(e) => setAcceptComment(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-[11px] font-medium text-slate-700 outline-none focus:bg-white focus:ring-1 focus:ring-emerald-500 placeholder:text-slate-400 min-h-15"
             />
          </div>
          <button
            disabled={accepting}
            onClick={() => accept({ taskId, payload: { comment: acceptComment } })}
            className="w-full mt-3 flex items-center justify-center gap-2 bg-emerald-600 text-white py-2.5 rounded-lg text-[10px] font-semibold uppercase tracking-wide shadow-lg shadow-emerald-100 hover:bg-emerald-700 active:scale-95 transition-all cursor-pointer"
          >
            {accepting ? <Spinner size="sm" /> : <>Commit to Task <Send size={12} /></>}
          </button>
        </ActionCard>

        <ActionCard
          title="Flag for Rejection"
          desc="Return task due to misalignment or scope issues"
          icon={<XCircle size={16} className="text-rose-500" />}
          border="border-rose-100"
        >
          <textarea
            placeholder="Document reason for rejection..."
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            className="w-full mt-3 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-[11px] font-medium text-slate-700 outline-none focus:bg-white focus:ring-1 focus:ring-rose-500 placeholder:text-slate-400 min-h-15"
          />
          <button
            disabled={rejecting}
            onClick={() => reject({ taskId, payload: { reason: rejectReason } })}
            className="w-full mt-3 bg-blue-600 text-white py-2.5 rounded-lg text-[10px] font-semibold uppercase tracking-wide hover:bg-rose-600 active:scale-95 transition-all cursor-pointer"
          >
            {rejecting ? <Spinner size="sm" /> : "Decline Assignment"}
          </button>
        </ActionCard>

        <ActionCard
          title="Timeline Adjustment"
          desc="Request additional buffer for completion"
          icon={<Clock size={16} className="text-amber-500" />}
          border="border-amber-100"
        >
          <div className="grid grid-cols-2 gap-3 mt-3">
            <div className="relative">
                <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                    type="date"
                    value={estimate}
                    onChange={(e) => setEstimate(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-[11px] font-bold text-slate-700 outline-none focus:bg-white focus:ring-1 focus:ring-amber-500 cursor-pointer"
                />
            </div>
            <input
                placeholder="Reason for delay..."
                value={delayReason}
                onChange={(e) => setDelayReason(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-[11px] font-medium text-slate-700 outline-none focus:bg-white focus:ring-1 focus:ring-amber-500"
            />
          </div>
          <button
            disabled={delaying}
            onClick={() => delay({ taskId, payload: { reason: delayReason, nextEstimate: estimate } })}
            className="w-full mt-3 border border-amber-200 bg-amber-50 text-amber-700 py-2.5 rounded-lg text-[10px] font-semibold uppercase tracking-wide hover:bg-amber-100 active:scale-95 transition-all cursor-pointer"
          >
            {delaying ? <Spinner size="sm" /> : "Submit Extension Request"}
          </button>
        </ActionCard>
      </div>
    </div>
  );
};

const ActionCard = ({ title, desc, icon, border, children }: any) => {
  return (
    <div className={`bg-white border-l-4 ${border} border-y border-r rounded-lg p-5 shadow-sm transition-shadow hover:shadow-md`}>
      <div className="flex items-start gap-3">
        <div className="mt-0.5">{icon}</div>
        <div className="flex-1">
          <div className="text-[11px] font-semibold uppercase text-slate-800 tracking-widest">
            {title}
          </div>
          <div className="text-[9px] font-bold text-slate-400 uppercase tracking-tight">
            {desc}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};

export default TaskActionPanel;