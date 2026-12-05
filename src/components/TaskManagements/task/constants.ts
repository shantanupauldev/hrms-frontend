export const statusColor: Record<string, string> = {
  ASSIGNED: "bg-indigo-100 text-indigo-700",
  ACCEPTED: "bg-cyan-100 text-cyan-700",
  IN_PROGRESS: "bg-blue-100 text-blue-700",
  REVIEW: "bg-purple-100 text-purple-700 animate-pulse",
  COMPLETED: "bg-emerald-100 text-emerald-700",
  BLOCKED: "bg-rose-100 text-rose-700",
  REOPENED: "bg-orange-100 text-orange-700",
};

export const priorityColor: Record<string, string> = {
  LOW: "bg-slate-100 text-slate-600",
  MEDIUM: "bg-blue-100 text-blue-700",
  HIGH: "bg-amber-100 text-amber-700",
  CRITICAL: "bg-rose-100 text-rose-700",
};