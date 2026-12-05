import { useMemo, useState } from "react";
import Spinner from "../ui/Spinner";
import ErrorState from "../ui/ErrorState";
import { useAllTask, useDeleteTask, useUpdateTask } from "@/hooks/useTask";
import TaskCommentBox from "./TaskCommentBox";
import TaskActionPanel from "./TaskActionPanel";
import TaskTimeline from "./TaskTimeline";
import TaskSubtaskBox from "./TaskSubtaskBox";
import { useForm } from "react-hook-form";
import { 
  Search, 
  Filter, 
  Trash2, 
  Edit3, 
  X, 
  MessageSquare, 
  Activity,
  ChevronRight,
  ShieldAlert,
  Database
} from "lucide-react";
import ManagerReviewBox from "./ManagerReviewBox";

type EditTaskForm = {
  title: string;
  description: string;
  priority: string;
};

const statusColor: any = {
  ASSIGNED: "bg-indigo-50 text-indigo-700 border-indigo-100",
  ACCEPTED: "bg-cyan-50 text-cyan-700 border-cyan-100",
  IN_PROGRESS: "bg-blue-50 text-blue-700 border-blue-100",
  REVIEW: "bg-purple-50 text-purple-700 border-purple-100",
  COMPLETED: "bg-emerald-50 text-emerald-700 border-emerald-100",
  BLOCKED: "bg-rose-50 text-rose-700 border-rose-100",
  REOPENED: "bg-orange-50 text-orange-700 border-orange-100",
};

const priorityColor: any = {
  LOW: "bg-slate-50 text-slate-600 border-slate-200",
  MEDIUM: "bg-blue-50 text-blue-700 border-blue-200",
  HIGH: "bg-amber-50 text-amber-700 border-amber-200",
  CRITICAL: "bg-rose-50 text-rose-700 border-rose-200",
};

const AllTask = () => {
  const { data, isLoading, isError } = useAllTask();
  const { mutate: deleteTask } = useDeleteTask();
  const { mutate: updateTask, isPending: updating } = useUpdateTask();

  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [editing, setEditing] = useState(false);

  const { register, handleSubmit, reset, formState: { } } = useForm<EditTaskForm>();

  const filtered = useMemo(() => {
    if (!data) return [];
    return data.filter((t: any) => {
      const matchSearch =
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.assignedTo.fullName.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === "ALL" || t.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [data, search, statusFilter]);

  const onUpdateTask = (values: EditTaskForm) => {
    updateTask({ taskId: selectedTask.id, payload: values }, {
      onSuccess: () => setEditing(false),
    });
  };

  if (isLoading) return <Spinner />;
  if (isError) return <ErrorState />;

  return (
    <div className="space-y-4">
      <div className="p-4 md:p-6 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Activity size={20} className="text-blue-600" /> Organizational Records
          </h2>
          <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mt-1">Cross-departmental Task Visibility</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
            <input
              placeholder="Search Subject..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 bg-white border border-slate-300 rounded-lg text-[11px] font-bold outline-none cursor-pointer transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div className="flex items-center gap-2 bg-white border border-slate-300 rounded-lg px-2">
            <Filter size={14} className="text-slate-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="py-2 bg-transparent text-[11px] font-semibold uppercase tracking-wide outline-none cursor-pointer"
            >
              <option value="ALL">Status: All</option>
              <option value="ASSIGNED">Assigned</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="REVIEW">Review</option>
              <option value="COMPLETED">Completed</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="block sm:hidden divide-y divide-slate-100">
          {filtered.map((task: any) => {
            const done = task.subtasks?.filter((s: any) => s.completed).length || 0;
            const total = task.subtasks?.length || 0;
            const progress = total === 0 ? 0 : Math.round((done / total) * 100);

            return (
              <div
                key={task.id}
                onClick={() => { setSelectedTask(task); setEditing(false); reset({ title: task.title, description: task.description, priority: task.priority }); }}
                className="p-4 space-y-3 cursor-pointer hover:bg-blue-50/30 transition-colors"
              >
                <div>
                  <div className="text-sm font-bold text-slate-800 uppercase tracking-tight">{task.title}</div>
                  <div className="text-[9px] font-semibold text-slate-400">#TRK-{String(task.id).padStart(4, "0")}</div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-lg bg-slate-100 flex items-center justify-center text-[10px] font-semibold text-slate-500">
                    {task.assignedTo.fullName.charAt(0)}
                  </div>
                  <span className="text-xs font-bold text-slate-600">{task.assignedTo.fullName}</span>
                </div>

                <div className="flex gap-2 flex-wrap">
                  <Badge text={task.priority} className={priorityColor[task.priority]} />
                  <Badge text={task.status} className={statusColor[task.status]} />
                </div>

                <div className="flex items-end justify-between gap-4">
                  <div className="flex-1">
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/50">
                      <div className="h-full bg-blue-600 transition-all duration-700" style={{ width: `${progress}%` }} />
                    </div>
                    <div className="text-[9px] font-semibold text-slate-400 mt-0.5 uppercase tracking-tight">{done}/{total} subtasks</div>
                  </div>
                  <span className="text-[11px] font-bold text-slate-500 font-mono italic shrink-0">
                    {new Date(task.dueDate).toLocaleDateString()}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-semibold uppercase tracking-wide text-slate-500 border-b border-slate-200">
                <th className="px-6 py-4">Task Identifier</th>
                <th className="px-6 py-4">Assignee</th>
                <th className="px-6 py-4 text-center">Priority</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4">Execution Progress</th>
                <th className="px-6 py-4 pr-6 text-right">Deadline</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filtered.map((task: any) => {
                const done = task.subtasks?.filter((s: any) => s.completed).length || 0;
                const total = task.subtasks?.length || 0;
                const progress = total === 0 ? 0 : Math.round((done / total) * 100);

                return (
                  <tr
                    key={task.id}
                    onClick={() => {
                      setSelectedTask(task);
                      setEditing(false);
                      reset({ title: task.title, description: task.description, priority: task.priority });
                    }}
                    className="group hover:bg-blue-50/30 transition-colors cursor-pointer"
                  >
                    <td className="px-6 py-4">
                      <div className="text-xs font-bold text-slate-800 uppercase tracking-tight">{task.title}</div>
                      <div className="text-[9px] font-semibold text-slate-400">#TRK-{String(task.id).padStart(4, '0')}</div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-lg bg-slate-100 flex items-center justify-center text-[10px] font-semibold text-slate-500">
                          {task.assignedTo.fullName.charAt(0)}
                        </div>
                        <span className="text-[11px] font-bold text-slate-600">{task.assignedTo.fullName}</span>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-center">
                      <Badge text={task.priority} className={priorityColor[task.priority]} />
                    </td>

                    <td className="px-6 py-4 text-center">
                      <Badge text={task.status} className={statusColor[task.status]} />
                    </td>

                    <td className="px-6 py-4 min-w-35">
                      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/50">
                        <div
                          className="h-full bg-blue-600 transition-all duration-700"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <div className="text-[9px] font-semibold text-slate-400 mt-1 uppercase tracking-tight">
                        Payload: {done}/{total} Units Completed
                      </div>
                    </td>

                    <td className="px-6 py-4 pr-6 text-right">
                      <div className="flex flex-col items-end">
                        <span className="text-[11px] font-bold text-slate-500 font-mono italic">
                          {new Date(task.dueDate).toLocaleDateString()}
                        </span>
                        <ChevronRight size={12} className="text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {selectedTask && (
        <div
          className="fixed inset-0 bg-slate-950/40 z-50 flex justify-end backdrop-blur-sm"
          onClick={() => setSelectedTask(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-140 bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300"
          >
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-start">
              <div>
                <div className="text-[10px] font-semibold text-blue-600 uppercase tracking-widest mb-1 flex items-center gap-2">
                  <Database size={12} /> Record Identifier #TRK-{selectedTask.id}
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {selectedTask.title}
                </h3>
              </div>
              <button onClick={() => setSelectedTask(null)} className="p-2 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {editing ? (
                <form onSubmit={handleSubmit(onUpdateTask)} className="space-y-4 p-4 bg-slate-50 border border-slate-200 rounded-lg">
                  <div className="space-y-1">
                    <label className="text-[9px] font-semibold uppercase text-slate-400 tracking-widest">Update Subject</label>
                    <input
                      {...register("title", { required: "Title required" })}
                      className="w-full bg-white border border-slate-200 px-3 py-2 text-sm font-bold rounded-lg outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-semibold uppercase text-slate-400 tracking-widest">Update Scope</label>
                    <textarea
                      {...register("description", { required: "Description required" })}
                      rows={4}
                      className="w-full bg-white border border-slate-200 px-3 py-2 text-sm font-medium rounded-lg outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button className="flex-1 bg-blue-600 text-white py-2 text-[10px] font-semibold uppercase tracking-wide rounded-lg">
                      {updating ? "Committing..." : "Save Changes"}
                    </button>
                    <button type="button" onClick={() => setEditing(false)} className="flex-1 bg-white border border-slate-200 text-slate-500 py-2 text-[10px] font-semibold uppercase tracking-wide rounded-lg">
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
                    <Activity size={12} /> Execution Scope
                  </div>
                  <p className="text-sm font-medium text-slate-600 leading-relaxed italic">{selectedTask.description}</p>
                  <button
                    onClick={() => setEditing(true)}
                    className="flex items-center gap-1.5 text-blue-600 text-[10px] font-semibold uppercase tracking-wide hover:underline cursor-pointer"
                  >
                    <Edit3 size={12} /> Modify Record
                  </button>
                </div>
              )}

              <div className="space-y-6 pt-6 border-t border-slate-100">
                <TaskSubtaskBox taskId={selectedTask.id} />
                <TaskActionPanel taskId={selectedTask.id} />
                
                {(selectedTask.status === "COMPLETED" || selectedTask.status === "REVIEW") &&
                  !selectedTask.reviews?.some((r: any) => r.type === "MANAGER") && (
                    <ManagerReviewBox taskId={selectedTask.id} />
                )}

                {selectedTask.reviews?.length > 0 && (
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-semibold uppercase text-slate-400 tracking-widest flex items-center gap-2">
                      <ShieldAlert size={12} /> Personnel Audit Reviews
                    </h4>
                    <div className="space-y-3">
                      {selectedTask.reviews.map((rev: any) => (
                        <div key={rev.id} className={`p-4 rounded-lg border ${rev.type === "MANAGER" ? "bg-purple-50 border-purple-100" : "bg-cyan-50 border-cyan-200"}`}>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-800">{rev.reviewer.fullName}</span>
                            <span className={`text-[8px] font-semibold px-2 py-0.5 rounded-lg uppercase tracking-widest ${rev.type === "MANAGER" ? "bg-purple-600 text-white" : "bg-cyan-600 text-white"}`}>
                              {rev.type}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[9px] font-bold text-slate-500 uppercase tracking-tight">
                            {rev.techKnowledge && <span>Tech: {rev.techKnowledge}/5</span>}
                            {rev.codingStructure && <span>Structure: {rev.codingStructure}/5</span>}
                            {rev.numberOfIssues !== null && <span className="text-rose-500">Bugs: {rev.numberOfIssues}</span>}
                          </div>
                          {rev.comment && <div className="mt-3 text-xs text-slate-600 flex items-start gap-2 italic"><MessageSquare size={12} className="shrink-0 mt-0.5" /> "{rev.comment}"</div>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                <TaskCommentBox taskId={selectedTask.id} />
                <TaskTimeline task={selectedTask} />
              </div>

              <div className="pt-8 border-t border-slate-100">
                <button
                  onClick={() => { if(confirm("Purge this task record?")) { deleteTask(selectedTask.id); setSelectedTask(null); } }}
                  className="w-full flex items-center justify-center gap-2 bg-rose-50 text-rose-600 border border-rose-100 py-3 text-[10px] font-semibold uppercase tracking-wide hover:bg-rose-600 hover:text-white transition-all cursor-pointer"
                >
                  <Trash2 size={14} /> Delete Task Record
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllTask;

const Badge = ({ text, className }: any) => (
  <span className={`px-2.5 py-1 rounded-lg text-[9px] font-semibold uppercase tracking-wide border border-transparent shadow-sm ${className}`}>
    {text}
  </span>
);