import Spinner from "../ui/Spinner";
import ErrorState from "../ui/ErrorState";
import { useManagerDashboard } from "@/hooks/useTask";
import { 
  ClipboardList, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Layers, 
  CheckSquare, 
  Hourglass,
  BarChart3,
  User
} from "lucide-react";

const ManagerTaskDashboard = () => {
  const { data, isLoading, isError } = useManagerDashboard();

  if (isLoading) return <Spinner />;
  if (isError) return <ErrorState />;

  const maxTaskWorkload = Math.max(
    ...data.workload.map((w: any) => Number(w.taskCount)),
    1
  );

  const maxSubtaskWorkload = Math.max(
    ...(data.subtasks?.workload || []).map((w: any) => Number(w.subtaskCount)),
    1
  );

  return (
    <div className="space-y-6 p-4">
      <div className="flex items-center gap-3 mb-2">
        <div className="h-9 w-9 shrink-0 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
          <BarChart3 size={20} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">Operational Analytics</h3>
          <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mt-1">
            Real-time Task distribution & workforce capacity
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Tasks" value={data.total} icon={<ClipboardList size={20}/>} color="text-blue-600" />
        <StatCard label="Pending" value={data.pending} icon={<Clock size={20}/>} color="text-amber-500" />
        <StatCard label="Completed" value={data.completed} icon={<CheckCircle2 size={20}/>} color="text-emerald-600" />
        <StatCard label="Overdue" value={data.overdue} icon={<AlertCircle size={20}/>} color="text-rose-600" />
        
        <StatCard label="Total Subtasks" value={data.subtasks?.total || 0} icon={<Layers size={20}/>} color="text-indigo-600" />
        <StatCard label="Sub-Completed" value={data.subtasks?.completed || 0} icon={<CheckSquare size={20}/>} color="text-emerald-600" />
        <StatCard label="Sub-Pending" value={data.subtasks?.pending || 0} icon={<Hourglass size={20}/>} color="text-pink-600" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <WorkloadSection
          title="Team Task Capacity"
          list={data.workload}
          countKey="taskCount"
          max={maxTaskWorkload}
          accentColor="bg-blue-600"
        />

        {data.subtasks?.workload?.length > 0 && (
          <WorkloadSection
            title="Subtask Distribution"
            list={data.subtasks.workload}
            countKey="subtaskCount"
            max={maxSubtaskWorkload}
            accentColor="bg-indigo-600"
          />
        )}
      </div>
    </div>
  );
};

const WorkloadSection = ({ title, list, countKey, max, accentColor }: any) => {
  return (
    <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
      <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
        <h3 className="text-[11px] font-semibold uppercase text-slate-500 tracking-widest flex items-center gap-2">
          <User size={14} /> {title}
        </h3>
        <span className="text-[9px] font-bold text-slate-400 uppercase italic">Ranked by volume</span>
      </div>

      <div className="p-4 space-y-3">
        {list.map((w: any, i: number) => {
          const percent = (Number(w[countKey]) / max) * 100;

          return (
            <div key={w.userId} className="group transition-all">
              <div className="flex justify-between items-end mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-semibold text-slate-300">0{i + 1}</span>
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-tight">{w.name}</span>
                </div>
                <span className="text-xs font-semibold text-slate-900">{w[countKey]}</span>
              </div>

              <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/50">
                <div
                  style={{ width: `${percent}%` }}
                  className={`h-full ${accentColor} transition-all duration-700 ease-out`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const StatCard = ({ label, value, icon, color }: any) => (
  <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm hover:shadow-md transition-all cursor-pointer">
    <div className="flex justify-between items-start">
      <div className={`p-2 bg-slate-50 rounded-lg ${color} border border-slate-100`}>
        {icon}
      </div>
      <div className="text-right">
        <p className="text-[10px] font-semibold uppercase text-slate-400 tracking-widest leading-none mb-1">
          {label}
        </p>
        <h4 className="text-xl font-bold text-slate-900 tracking-tight">
          {value}
        </h4>
      </div>
    </div>
  </div>
);

export default ManagerTaskDashboard;