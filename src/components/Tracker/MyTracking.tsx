import { useMyTrackings } from "@/hooks/useTimeTracking";
import Spinner from "../ui/Spinner";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  PauseCircle,
  Timer,
  Activity,
  Calendar,
  Database,
} from "lucide-react";

const format12Hour = (time?: string | null) => {
  if (!time) return "—";
  return new Date(time).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
};

const formatMinutes = (mins?: number) => {
  if (!mins && mins !== 0) return "—";
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (!h) return `${m}m`;
  if (!m) return `${h}h`;
  return `${h}h ${m}m`;
};

const getProgress = (spent: number, estimated: number) => {
  if (!estimated) return 0;
  return Math.min((spent / estimated) * 100, 100);
};

const priorityClasses: Record<string, string> = {
  CRITICAL: "bg-rose-50 text-rose-700 border-rose-100",
  HIGH: "bg-amber-50 text-amber-700 border-amber-100",
  MEDIUM: "bg-blue-50 text-blue-700 border-blue-100",
  LOW: "bg-slate-50 text-slate-500 border-slate-200",
};

export default function MyTracking() {
  const { data, isLoading } = useMyTrackings();
  const navigate = useNavigate();

  if (isLoading) return <Spinner />;

  const totalTracked = data?.reduce((a: number, t: any) => a + (t.minutes || 0), 0) || 0;
  const totalPaused = data?.reduce((a: number, t: any) => a + (t.pausedMinutes || 0), 0) || 0;
  const activeCount = data?.filter((t: any) => !t.endTime).length || 0;

  return (
    <div className="max-w-5xl space-y-4">
      <button
        type="button"
        onClick={() => navigate({ to: "/task-managements" })}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors cursor-pointer"
      >
        <ArrowLeft size={16} /> Back to tasks
      </button>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Timer size={18} />
            </div>
            <div>
              <h1 className="text-sm font-semibold text-slate-900">
                My time tracking
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Time you've logged against your tasks
              </p>
            </div>
          </div>
          {activeCount > 0 && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-emerald-50 text-emerald-600 border border-emerald-100">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {activeCount} active now
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
          <KPICard label="Total time logged" value={formatMinutes(totalTracked)} icon={<Timer size={16} />} color="blue" />
          <KPICard label="Paused time" value={formatMinutes(totalPaused)} icon={<PauseCircle size={16} />} color="amber" />
          <KPICard label="Active now" value={activeCount} icon={<Activity size={16} />} color="emerald" />
        </div>
      </div>

      {!data?.length ? (
        <div className="bg-white border border-slate-200 rounded-xl py-16 text-center">
          <Database size={28} className="mx-auto mb-3 text-slate-300" />
          <p className="text-sm font-medium text-slate-500">No time tracked yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {data.map((t: any) => {
            const progress = getProgress(t.minutes, t.estimatedMinutes);
            const running = !t.endTime;

            return (
              <div
                key={t.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-blue-200 transition-colors"
              >
                <div className="p-4 border-b border-slate-100 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-slate-900 truncate">
                      {t.task.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1 text-xs text-slate-400">
                      <span>#{t.id}</span>
                      <span>·</span>
                      <span className="text-blue-600 font-medium">{t.task.status}</span>
                    </div>
                  </div>
                  <span className={`shrink-0 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide border ${priorityClasses[t.task.priority]}`}>
                    {t.task.priority}
                  </span>
                </div>

                <div className="p-4 grid grid-cols-2 gap-2">
                  <DataTile label="Logged" value={formatMinutes(t.minutes)} />
                  <DataTile label="Estimated" value={formatMinutes(t.estimatedMinutes)} accent />
                  <DataTile label="Paused" value={formatMinutes(t.pausedMinutes)} />
                  <DataTile label="Status" value={running ? "Running" : "Completed"} isStatus active={running} />
                </div>

                <div className="px-4 pb-4">
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-[11px] font-medium text-slate-400">Progress vs estimate</span>
                    <span className={`text-xs font-semibold ${progress >= 100 ? "text-rose-600" : "text-blue-600"}`}>
                      {progress.toFixed(0)}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-1000 ${progress >= 100 ? "bg-rose-500" : "bg-blue-600"}`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <div className="px-4 py-3 bg-slate-50/60 border-t border-slate-100 grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Calendar size={12} className="text-slate-300" />
                    Started <span className="font-mono text-slate-700">{format12Hour(t.startTime)}</span>
                  </div>
                  <div className="flex items-center justify-end gap-2 text-xs text-slate-500 text-right">
                    Ended <span className="font-mono text-slate-700">{running ? "—" : format12Hour(t.endTime)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const KPI_COLORS: Record<string, string> = {
  blue: "bg-blue-50 text-blue-600",
  amber: "bg-amber-50 text-amber-600",
  emerald: "bg-emerald-50 text-emerald-600",
};

const KPICard = ({ label, value, icon, color }: any) => (
  <div className="p-4 flex items-center justify-between gap-3">
    <div>
      <p className="text-[11px] font-medium text-slate-400">{label}</p>
      <h3 className="mt-0.5 text-xl font-bold text-slate-900">{value}</h3>
    </div>
    <div className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 ${KPI_COLORS[color]}`}>
      {icon}
    </div>
  </div>
);

const DataTile = ({ label, value, accent = false, isStatus = false, active = false }: any) => (
  <div className={`p-2.5 rounded-lg border ${accent ? "bg-blue-50 border-blue-100" : "bg-slate-50 border-slate-100"}`}>
    <p className="text-[10px] font-medium text-slate-400 mb-0.5">{label}</p>
    <p className={`text-xs font-semibold ${
      isStatus ? (active ? "text-emerald-600" : "text-slate-500") : (accent ? "text-blue-700" : "text-slate-700")
    }`}>
      {value}
    </p>
  </div>
);
