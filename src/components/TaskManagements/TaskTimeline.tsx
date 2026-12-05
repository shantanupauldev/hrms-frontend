import React from "react";
import { 
  MessageSquare, 
  History, 
  Clock, 
  ArrowRight, 
  CircleDot,
  Fingerprint
} from "lucide-react";

const TaskTimeline = ({ task }: { task: any }) => {
  const merged = [
    ...(task.activities || []).map((a: any) => ({
      type: "activity",
      date: a.createdAt,
      data: a,
    })),
    ...(task.comments || []).map((c: any) => ({
      type: "comment",
      date: c.createdAt,
      data: c,
    })),
  ].sort(
    (a: any, b: any) =>
      new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  if (!merged.length)
    return (
      <div className="flex flex-col items-center justify-center p-10 border border-dashed border-slate-200 rounded-lg bg-slate-50/50">
        <History size={24} className="text-slate-300 mb-2" />
        <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
          No audit history recorded
        </p>
      </div>
    );

  return (
    <div className="mt-8 space-y-0 relative before:absolute before:inset-0 before:ml-4.5 before:-translate-x-px before:h-full before:w-0.5 before:bg-slate-100">
      <div className="flex items-center gap-3 mb-6 px-1">
        <div className="h-9 w-9 shrink-0 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
          <History size={16} />
        </div>
        <div>
          <h4 className="text-[11px] font-semibold uppercase text-slate-800 tracking-widest leading-none">
            Event Log
          </h4>
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tight mt-1">
            Chronological audit of task lifecycle
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {merged.map((item: any, i: number) => (
          <TimelineItem key={i} item={item} />
        ))}
      </div>
    </div>
  );
};

export default TaskTimeline;

const TimelineItem = ({ item }: any) => {
  if (item.type === "comment") {
    const c = item.data;

    return (
      <div className="relative flex items-start gap-4 animate-in fade-in slide-in-from-left-2 duration-300">
        <Avatar name={c.user.fullName} icon={<MessageSquare size={10} />} />

        <div className="bg-white border border-slate-200 rounded-lg p-4 flex-1 shadow-sm hover:border-blue-200 transition-colors">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[11px] font-semibold uppercase text-slate-800 tracking-tight">
              {c.user.fullName}
            </span>
            <span className="text-[9px] font-bold text-slate-400 uppercase">
              {new Date(c.createdAt).toLocaleDateString()}
            </span>
          </div>

          <p className="text-xs font-medium text-slate-600 leading-relaxed italic">
            "{c.comment}"
          </p>

          {c.delayReason && (
            <div className="mt-2 flex items-center gap-2 p-2 bg-rose-50 border border-rose-100 rounded-lg">
              <Clock size={12} className="text-rose-500" />
              <span className="text-[10px] font-semibold text-rose-700 uppercase tracking-tight">
                Blocker: {c.delayReason}
              </span>
            </div>
          )}

          <div className="text-[9px] font-bold text-slate-300 uppercase tracking-widest mt-3 flex items-center gap-1">
            <Fingerprint size={10} /> Recorded at {new Date(c.createdAt).toLocaleTimeString()}
          </div>
        </div>
      </div>
    );
  }

  const a = item.data;

  return (
    <div className="relative flex items-start gap-4 opacity-80 group hover:opacity-100 transition-opacity">
      <Avatar name={a.actionBy.fullName} isSystem />

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 flex-1 flex flex-col md:flex-row md:items-center justify-between gap-2">
        <div>
          <div className="text-[10px] font-semibold uppercase text-slate-500 tracking-widest flex items-center gap-2">
            <CircleDot size={10} className="text-blue-500" />
            {a.action.replaceAll("_", " ")}
          </div>

          <div className="flex items-center gap-2 mt-1">
            {a.oldValue && (
              <span className="text-[9px] font-bold text-slate-400 uppercase line-through decoration-slate-300">
                {a.oldValue}
              </span>
            )}
            {a.oldValue && a.newValue && <ArrowRight size={10} className="text-slate-300" />}
            {a.newValue && (
              <span className="text-[9px] font-semibold text-blue-600 uppercase">
                {a.newValue}
              </span>
            )}
          </div>
        </div>

        <div className="text-[9px] font-bold text-slate-400 uppercase">
          {new Date(a.createdAt).toLocaleString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
};

const Avatar = ({ name, icon, isSystem = false }: { name: string; icon?: React.ReactNode; isSystem?: boolean }) => (
  <div className="relative shrink-0 z-10">
    <div className={`h-9 w-9 rounded-lg flex items-center justify-center text-[11px] font-semibold italic shadow-sm border ${
      isSystem 
        ? "bg-slate-100 text-slate-400 border-slate-200" 
        : "bg-blue-600 text-white border-slate-900"
    }`}>
      {name.charAt(0)}
    </div>
    {icon && (
      <div className="absolute -bottom-1 -right-1 bg-blue-600 text-white p-1 rounded-lg shadow-sm border border-white">
        {icon}
      </div>
    )}
  </div>
);