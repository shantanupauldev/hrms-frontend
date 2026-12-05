import { useEffect, useState } from "react";
import Spinner from "../ui/Spinner";
import ErrorState from "../ui/ErrorState";
import { useCompleteSubtask, useMyTasks, useReopenTask } from "@/hooks/useTask";
import {
  useStartTracking,
  useStopTracking,
  useToggleTracking,
  useMyTrackings,
} from "@/hooks/useTimeTracking";
import TaskCommentBox from "./TaskCommentBox";
import TaskStatusUpdate from "./TaskStatusUpdate";
import TaskActionPanel from "./TaskActionPanel";
import TaskTimeline from "./TaskTimeline";
import EmployeeReviewBox from "./EmployeeReviewBox";
import { FaMessage } from "react-icons/fa6";
import { Link } from "@tanstack/react-router";
import EstimatedTimeModal from "./EstimatedTimeModal";
import SubtaskProgress from "./task/SubtaskProgress";
import { priorityColor, statusColor } from "./task/constants";
import {
  Activity,
  Calendar,
  Check,
  Database,
  Layers,
  Loader2,
  Pause,
  Play,
  RefreshCcw,
  Square,
  Target,
} from "lucide-react";

const MyTask = () => {
  const { data, isLoading, isError } = useMyTasks();
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [timeTask, setTimeTask] = useState<any>(null);
  const [expandedTaskId, setExpandedTaskId] = useState<number | null>(null);

  const { mutate: reopenTask, isPending: reopening } = useReopenTask();
  const { mutate: completeSubtask, isPending } = useCompleteSubtask();
  const { mutate: startTracking, isPending: starting } = useStartTracking();
  const { mutate: stopTracking, isPending: stopping } = useStopTracking();
  const { data: trackings } = useMyTrackings();
  const { mutate: toggleTracking, isPending: toggling } = useToggleTracking();

  const isRunning = (taskId: number) => {
    return trackings?.some(
      (t: any) => t.task.id === taskId && !t.endTime && !t.lastPausedAt,
    );
  };

  const isPaused = (taskId: number) => {
    return trackings?.some(
      (t: any) => t.task.id === taskId && !t.endTime && t.lastPausedAt,
    );
  };

  useEffect(() => {
    if (!selectedTask) return;

    const updated = data?.find((t: any) => t.id === selectedTask.id);
    if (updated) setSelectedTask(updated);
  }, [data]);

  if (isLoading) return <Spinner />;
  if (isError) return <ErrorState />;

  return (
    <>
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden animate-in fade-in duration-500">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 shrink-0 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Target size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 leading-none">
                My Assignments
              </h3>
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mt-1">
                Active operational queue & performance tracking
              </p>
            </div>
          </div>

          <Link to="/mytracking">
            <button className="flex items-center gap-2 px-5 py-2 bg-white border border-slate-300 rounded-lg text-[10px] font-semibold uppercase tracking-wide text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-all cursor-pointer">
              <Activity size={14} /> Open Time Tracker
            </button>
          </Link>
        </div>

        <div className="block sm:hidden divide-y divide-slate-100">
          {data?.map((task: any) => {
            const overdue = new Date(task.dueDate).getTime() < Date.now() && task.status !== "COMPLETED";
            const total = task.subtasks?.length || 0;
            const done = task.subtasks?.filter((s: any) => s.completed).length || 0;

            return (
              <div
                key={task.id}
                onClick={() => setSelectedTask(task)}
                className={`p-4 space-y-3 cursor-pointer ${overdue ? "bg-rose-50/40" : "bg-white"}`}
              >
                <div>
                  <div className="text-sm font-bold text-slate-800 uppercase tracking-tight">{task.title}</div>
                  <div className="text-[10px] font-semibold text-slate-400">#TRK-{String(task.id).padStart(4, "0")}</div>
                </div>

                <div className="flex gap-2 flex-wrap">
                  <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-lg border uppercase tracking-widest ${priorityColor[task.priority]}`}>{task.priority}</span>
                  <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-lg border uppercase tracking-widest ${statusColor[task.status]}`}>{task.status.replace(/_/g, " ")}</span>
                  {overdue && <span className="text-[9px] font-semibold px-2 py-0.5 rounded-lg bg-rose-100 text-rose-600 border border-rose-200 uppercase">Overdue</span>}
                </div>

                <div className="flex items-center justify-between">
                  <div className={`flex items-center gap-1.5 text-xs font-bold ${overdue ? "text-rose-600" : "text-slate-500"}`}>
                    <Calendar size={12} />
                    {new Date(task.dueDate).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="h-5 w-5 rounded-lg bg-slate-100 flex items-center justify-center text-[9px] font-semibold text-slate-400 border border-slate-200">
                      {task.createdBy.fullName.charAt(0)}
                    </div>
                    <span className="text-[11px] font-bold text-slate-600 truncate max-w-24">{task.createdBy.fullName}</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[10px] font-semibold text-slate-500 mb-1">
                    <span>Progress</span><span>{done}/{total}</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600 transition-all" style={{ width: `${total === 0 ? 0 : (done / total) * 100}%` }} />
                  </div>
                </div>

                <div className="flex gap-2 pt-1 border-t border-dashed border-slate-100" onClick={(e) => e.stopPropagation()}>
                  <button
                    disabled={isRunning(task.id) || starting}
                    onClick={() => setTimeTask(task)}
                    className={`flex-1 h-9 flex items-center justify-center gap-1 text-xs font-bold rounded-lg border transition-all ${isRunning(task.id) ? "bg-slate-50 text-slate-300 border-slate-100" : "bg-emerald-50 text-emerald-600 border-emerald-200"}`}
                  >
                    <Play size={13} fill={isRunning(task.id) ? "none" : "currentColor"} /> Start
                  </button>
                  <button
                    disabled={toggling}
                    onClick={() => toggleTracking(task.id)}
                    className={`flex-1 h-9 flex items-center justify-center gap-1 text-xs font-bold rounded-lg border transition-all ${isPaused(task.id) ? "bg-amber-50 text-amber-600 border-amber-200" : "bg-blue-50 text-blue-600 border-blue-200"}`}
                  >
                    {isPaused(task.id) ? <Play size={13} /> : <Pause size={13} />}
                    {isPaused(task.id) ? "Resume" : "Pause"}
                  </button>
                  <button
                    disabled={!isRunning(task.id) || stopping}
                    onClick={() => stopTracking(task.id)}
                    className={`flex-1 h-9 flex items-center justify-center gap-1 text-xs font-bold rounded-lg border transition-all ${!isRunning(task.id) ? "bg-slate-50 text-slate-300 border-slate-100" : "bg-rose-50 text-rose-600 border-rose-200"}`}
                  >
                    <Square size={13} fill="currentColor" /> Stop
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 text-slate-500 uppercase text-[10px] font-semibold tracking-widest border-b border-slate-200">
                <th className="px-6 py-4">Task Identification</th>
                <th className="px-6 py-4 text-center">Priority</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4">Deadline</th>
                <th className="px-6 py-4">Authority</th>
                <th className="px-6 py-4 text-center">Progress</th>
                <th className="px-6 py-4 pr-6 text-right">Execution Control</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {data?.map((task: any) => {
                const overdue =
                  new Date(task.dueDate).getTime() < Date.now() &&
                  task.status !== "COMPLETED";

                const total = task.subtasks?.length || 0;
                const done =
                  task.subtasks?.filter((s: any) => s.completed).length || 0;

                return (
                  <tr
                    key={task.id}
                    onClick={() => setSelectedTask(task)}
                    className={`
                group transition-colors cursor-pointer
                hover:bg-blue-50/30
                ${overdue ? "bg-rose-50/40" : "bg-white"}
              `}
                  >
                    <td className="px-6 py-5 max-w-md">
                      <div className="text-xs font-bold text-slate-800 uppercase tracking-tight group-hover:text-blue-700 transition-colors">
                        {task.title}
                      </div>

                      <div
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedTaskId(expandedTaskId === task.id ? null : task.id);
                        }}
                        className={`mt-1.5 text-[11px] font-medium leading-relaxed text-slate-500 ${expandedTaskId === task.id ? "" : "line-clamp-1"}`}
                      >
                        {task.description}
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedTaskId(expandedTaskId === task.id ? null : task.id);
                        }}
                        className="mt-2 text-[9px] font-semibold uppercase tracking-wide text-blue-500 hover:text-blue-700"
                      >
                        {expandedTaskId === task.id ? "[ Minimize ]" : "[ Read Brief ]"}
                      </button>
                    </td>

                    <td className="px-6 py-4 text-center">
                      <span className={`px-2.5 py-1 rounded-lg text-[9px] font-semibold uppercase tracking-wide border ${priorityColor[task.priority]}`}>
                        {task.priority}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-center">
                      <span className={`px-2.5 py-1 rounded-lg text-[9px] font-semibold uppercase tracking-wide border ${statusColor[task.status]}`}>
                        {task.status.replace("_", " ")}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className={`flex items-center gap-2 text-[11px] font-bold ${overdue ? "text-rose-600" : "text-slate-500"}`}>
                        <Calendar size={12} />
                        {new Date(task.dueDate).toLocaleDateString()}
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-lg bg-slate-100 flex items-center justify-center text-[10px] font-semibold text-slate-400 border border-slate-200">
                          {task.createdBy.fullName.charAt(0)}
                        </div>
                        <span className="text-[11px] font-bold text-slate-600 truncate max-w-25">
                          {task.createdBy.fullName}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-center">
                      <div className="flex flex-col items-center gap-1">
                        <span className="text-[10px] font-semibold text-slate-700">{done}/{total}</span>
                        <div className="w-12 h-1 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-blue-600 transition-all duration-500"
                            style={{ width: `${total === 0 ? 0 : (done / total) * 100}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4 pr-6 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          disabled={isRunning(task.id) || starting}
                          onClick={(e) => { e.stopPropagation(); setTimeTask(task); }}
                          title="Start Tracking"
                          className={`p-2 rounded-lg transition-all cursor-pointer border ${isRunning(task.id) ? "bg-slate-50 text-slate-300 border-slate-100" : "bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-600 hover:text-white"}`}
                        >
                          <Play size={14} fill={isRunning(task.id) ? "none" : "currentColor"} />
                        </button>

                        <button
                          disabled={toggling}
                          onClick={(e) => { e.stopPropagation(); toggleTracking(task.id); }}
                          title={isPaused(task.id) ? "Resume" : "Pause"}
                          className={`p-2 rounded-lg transition-all cursor-pointer border ${isPaused(task.id) ? "bg-amber-50 text-amber-600 border-amber-200 hover:bg-amber-600 hover:text-white" : "bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-600 hover:text-white"}`}
                        >
                          {isPaused(task.id) ? <Play size={14} /> : <Pause size={14} />}
                        </button>

                        <button
                          disabled={!isRunning(task.id) || stopping}
                          onClick={(e) => { e.stopPropagation(); stopTracking(task.id); }}
                          title="Stop Tracking"
                          className={`p-2 rounded-lg transition-all cursor-pointer border ${!isRunning(task.id) ? "bg-slate-50 text-slate-300 border-slate-100" : "bg-rose-50 text-rose-600 border-rose-200 hover:bg-rose-600 hover:text-white"}`}
                        >
                          <Square size={14} fill="currentColor" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-between items-center opacity-50">
            <div className="flex items-center gap-2">
              <Database size={12} className="text-slate-400" />
              <span className="text-[9px] font-semibold uppercase tracking-wide text-slate-400">
                Assignment Trace Active
              </span>
            </div>
            <span className="text-[9px] font-bold text-slate-400 uppercase italic">
              Click any record for full audit panel
            </span>
          </div>
        </div>

        <EstimatedTimeModal
          open={!!timeTask}
          taskTitle={timeTask?.title}
          isPending={starting}
          onClose={() => setTimeTask(null)}
          onSubmit={(estimatedTime) => {
            startTracking({ taskId: timeTask.id, estimatedTime });
            setTimeTask(null);
          }}
        />
      </div>
      {selectedTask && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex justify-end"
          onClick={() => setSelectedTask(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:w-130 h-full bg-white shadow-2xl p-4 sm:p-6 overflow-y-auto"
          >
            <div className="space-y-4 animate-in fade-in slide-in-from-left-4 duration-500">
              <div>
                <div className="flex items-center gap-2 text-[10px] font-semibold text-blue-600 uppercase tracking-wide mb-1">
                  <span className="bg-blue-600 text-white px-1.5 py-0.5 rounded-lg shadow-sm">
                    Record
                  </span>
                  #TRK-{String(selectedTask.id).padStart(4, "0")}
                </div>

                <h2 className="text-xl font-bold text-slate-900 leading-tight">
                  {selectedTask.title}
                </h2>
              </div>

              <div className="relative">
                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-slate-200 rounded-full" />
                <div className="pl-4">
                  <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1">
                    Executive Briefing
                  </p>
                  <p className="text-sm font-medium text-slate-600 leading-relaxed italic">
                    "{selectedTask.description}"
                  </p>
                </div>
              </div>
            </div>

            <SubtaskProgress subtasks={selectedTask.subtasks} />

            {(selectedTask.status === "COMPLETED" ||
              selectedTask.status === "REVIEW") && (
              <div className="mt-8 pt-6 border-t border-slate-100 animate-in fade-in zoom-in-95 duration-500">
                <div className="flex items-center gap-3 mb-4 px-1">
                  <div>
                    <h4 className="text-[11px] font-semibold uppercase text-slate-800 tracking-widest leading-none">
                      Task Reactivation
                    </h4>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tight mt-1">
                      Return this record to active status for further
                      adjustments
                    </p>
                  </div>
                </div>

                <button
                  disabled={reopening}
                  onClick={() => reopenTask(selectedTask.id)}
                  className="
        w-full 
        flex items-center justify-center gap-3
        bg-white border border-amber-200 
        text-amber-700 py-3 
        rounded-lg text-[10px] font-semibold 
        uppercase tracking-wide 
        hover:bg-amber-50 hover:border-amber-300
        active:scale-[0.98] 
        transition-all 
        disabled:opacity-30 
        cursor-pointer
        shadow-sm
      "
                >
                  {reopening ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <>
                      Request Task Reopening <RefreshCcw size={14} />
                    </>
                  )}
                </button>

                <p className="mt-3 text-[9px] font-bold text-slate-400 uppercase text-center italic tracking-tight">
                  * This action will be logged in the permanent event history
                </p>
              </div>
            )}

            <TaskStatusUpdate
              taskId={selectedTask.id}
              currentStatus={selectedTask.status}
            />

            <TaskActionPanel taskId={selectedTask.id} />
            <TaskCommentBox taskId={selectedTask.id} />

            {selectedTask.status === "COMPLETED" ||
            selectedTask.status === "REVIEW" ? (
              <EmployeeReviewBox taskId={selectedTask.id} />
            ) : null}

            {selectedTask.reviews?.length > 0 && (
              <div className="mt-8">
                <h4 className="font-bold text-slate-700 mb-3">Reviews</h4>
                <div className="space-y-3">
                  {selectedTask.reviews.map((rev: any) => (
                    <div
                      key={rev.id}
                      className={`border rounded-xl p-4 ${
                        rev.type === "MANAGER"
                          ? "bg-purple-50 border-purple-200"
                          : "bg-cyan-50 border-cyan-200"
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div className="font-semibold text-slate-800">
                          {rev.reviewer.fullName}
                        </div>
                        <span className="text-xs px-2 py-1 bg-indigo-600 text-white rounded">
                          {rev.type}
                        </span>
                      </div>

                      <div className="mt-2 text-xs text-slate-600 space-y-1">
                        {rev.codingStructure && (
                          <div>Code Structure {rev.codingStructure}</div>
                        )}
                        {rev.techKnowledge && (
                          <div>Tech Knowledge {rev.techKnowledge}</div>
                        )}
                        {rev.instructionFollow && (
                          <div>Instruction {rev.instructionFollow}</div>
                        )}
                        {rev.helpBehaviour && (
                          <div>Help Behaviour {rev.helpBehaviour}</div>
                        )}
                      </div>

                      {rev.comment && (
                        <div className="mt-2 text-sm text-slate-700 flex items-center gap-1">
                          <FaMessage />
                          {rev.comment}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
<div className="mt-8 animate-in fade-in slide-in-from-top-4 duration-500">
  <div className="flex items-center gap-3 mb-4 px-1">
    <div className="h-9 w-9 shrink-0 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
      <Layers size={16} />
    </div>
    <div>
      <h4 className="text-[11px] font-semibold uppercase text-slate-800 tracking-widest leading-none">
        Subtask Inventory
      </h4>
      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tight mt-1">
        Granular breakdown of operational requirements
      </p>
    </div>
  </div>

  <div className="space-y-2">
    {selectedTask.subtasks?.length > 0 ? (
      selectedTask.subtasks.map((sub: any) => (
        <div
          key={sub.id}
          className={`
            flex justify-between items-center px-4 py-3 rounded-lg border transition-all
            ${sub.completed 
              ? "bg-slate-50 border-slate-100 opacity-70" 
              : "bg-white border-slate-200 hover:border-blue-300 shadow-xs"}
          `}
        >
          <div className="flex items-center gap-3">
            {sub.completed ? (
              <div className="h-4 w-4 rounded-lg bg-emerald-500 flex items-center justify-center text-white shadow-sm shadow-emerald-100">
                <Check size={12} strokeWidth={4} />
              </div>
            ) : (
              <div className="h-4 w-4 rounded-lg border-2 border-slate-300" />
            )}
            
            <span
              className={`text-xs uppercase tracking-tight ${
                sub.completed
                  ? "line-through text-slate-400 font-medium"
                  : "font-semibold text-slate-700"
              }`}
            >
              {sub.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {sub.completed ? (
              <span className="text-[9px] font-semibold uppercase tracking-wide text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-100">
                Verified
              </span>
            ) : (
              <button
                disabled={isPending}
                onClick={() => completeSubtask(sub.id)}
                className="
                  text-[9px] font-semibold uppercase tracking-wide 
                  bg-blue-600 text-white px-4 py-1.5 
                  rounded-lg shadow-sm hover:bg-blue-600 
                  transition-all active:scale-95 cursor-pointer
                  disabled:opacity-20
                "
              >
                {isPending ? "Processing..." : "Complete Task"}
              </button>
            )}
          </div>
        </div>
      ))
    ) : (
      <div className="p-6 text-center border border-dashed border-slate-200 rounded-lg bg-slate-50/50">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400 italic">
          No subtasks defined for this record
        </p>
      </div>
    )}
  </div>
</div>

            <div className="mt-10">
              <h4 className="font-bold text-slate-700 mb-4">
                Activity & Updates
              </h4>
              <TaskTimeline task={selectedTask} />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MyTask;
