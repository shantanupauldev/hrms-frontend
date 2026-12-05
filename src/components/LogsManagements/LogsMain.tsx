import { Fragment, useState } from "react";
import {
  AlertTriangle,
  Trash2,
  ChevronDown,
  ChevronUp,
  Search,
  Filter,
  RotateCcw,
  Clock,
  User,
  X,
} from "lucide-react";
import Spinner from "@/components/ui/Spinner";
import ErrorState from "@/components/ui/ErrorState";
import {
  useErrorLogs,
  useErrorLog,
  useDeleteLog,
  useDeleteAllLogs,
  usePurgeLogs,
} from "@/hooks/useLogs";
import type { LogsFilter } from "@/serverActions/logsActions";

const getFriendlyStatusLabel = (status: number) => {
  if (status >= 500) return "Server error";
  if (status === 401) return "Not signed in";
  if (status === 403) return "Access denied";
  if (status === 404) return "Not found";
  if (status === 400) return "Bad request";
  return "Error";
};

const statusBadge = (status: number) => {
  const base =
    "px-2 py-0.5 rounded-full text-[10px] font-semibold border text-center inline-block whitespace-nowrap";
  if (status >= 500) return `${base} bg-rose-50 text-rose-600 border-rose-100`;
  if (status === 401 || status === 403)
    return `${base} bg-rose-50 text-rose-600 border-rose-100`;
  if (status === 404)
    return `${base} bg-amber-50 text-amber-600 border-amber-100`;
  return `${base} bg-slate-50 text-slate-600 border-slate-200`;
};

const formatTime = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

const getDisplayUser = (log: { userId?: number | "Guest"; userName?: string | null }) => {
  if (log.userName) return log.userName;
  if (!log.userId || log.userId === "Guest") return "Guest";
  return `User #${log.userId}`;
};

const FRIENDLY_ERROR_TYPES: Record<string, string> = {
  NotFoundException: "Not found",
  BadRequestException: "Invalid request",
  UnauthorizedException: "Not signed in",
  ForbiddenException: "Access denied",
  ConflictException: "Conflict",
  InternalServerErrorException: "Server error",
  QueryFailedError: "Database error",
  ValidationError: "Invalid input",
};

const getFriendlyErrorType = (errorName?: string) => {
  if (!errorName) return "Unknown issue";
  if (FRIENDLY_ERROR_TYPES[errorName]) return FRIENDLY_ERROR_TYPES[errorName];
  return errorName.replace(/([a-z0-9])([A-Z])/g, "$1 $2");
};

const getFriendlyAction = (request: string) => {
  if (!request) return "Unknown action";
  const parts = request.split(" ");
  const method = parts[0] || "";
  const url = parts[1] || "";
  if (!url) return request;

  const path = url.split("?")[0];

  if (path.includes("/auth/login")) return "Signing in";
  if (path.includes("/auth/logout")) return "Signing out";
  if (path.includes("/users/reset-password")) return "Resetting a password";
  if (path.includes("/users/forgot-password")) return "Requesting a password reset";

  if (path.includes("/certificates/generate")) return "Generating an internship certificate";
  if (path.includes("/certificates/download")) return "Downloading a certificate";
  if (path.includes("/certificates")) {
    if (method === "POST") return "Creating a certificate template";
    if (method === "DELETE") return "Deleting a certificate template";
    return "Managing certificates";
  }

  if (path.includes("/logs/errors")) {
    if (method === "DELETE") {
      if (path.includes("/all")) return "Clearing all error logs";
      if (path.includes("/purge")) return "Cleaning up old error logs";
      return "Deleting an error log";
    }
    return "Viewing error logs";
  }

  if (path.includes("/leaves")) {
    if (method === "POST") return "Applying for leave";
    if (method === "PUT" || path.includes("/approve") || path.includes("/reject")) return "Reviewing a leave request";
    if (method === "DELETE") return "Cancelling a leave request";
    return "Managing leave";
  }

  if (path.includes("/attendance")) {
    if (path.includes("/clock-in")) return "Clocking in";
    if (path.includes("/clock-out")) return "Clocking out";
    if (method === "POST") return "Submitting an attendance correction";
    return "Updating attendance";
  }

  if (path.includes("/employees") || path.includes("/users")) {
    if (method === "POST") return "Adding a new employee";
    if (method === "PUT" || method === "PATCH") return "Updating an employee profile";
    if (method === "DELETE") return "Removing an employee";
    return "Updating an employee record";
  }

  const segments = path.split("/").filter(s => s && s !== "api" && s !== "v1" && !s.match(/^\d+$/));
  if (segments.length > 0) {
    const actionName = segments.map(s => s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, " ")).join(" → ");
    return `${method} ${actionName}`;
  }

  return request;
};

const PurgeModal = ({
  onClose,
  onConfirm,
  isPending,
}: {
  onClose: () => void;
  onConfirm: (days: number) => void;
  isPending: boolean;
}) => {
  const [days, setDays] = useState("30");

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-sm">
        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <RotateCcw size={16} className="text-amber-600" />
            <h3 className="text-sm font-semibold text-slate-900">
              Clean up old logs
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>
        <div className="p-5 space-y-4">
          <p className="text-xs text-slate-500">
            Permanently remove logs older than a set number of days.
          </p>
          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-slate-600 mb-1.5">
              Delete logs older than (days)
            </label>
            <input
              type="number"
              min={1}
              value={days}
              onChange={(e) => setDays(e.target.value)}
              className="w-full h-10 px-3 border border-slate-300 rounded-lg text-sm text-slate-800 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
            />
          </div>
        </div>
        <div className="flex gap-3 p-5 border-t border-slate-100">
          <button
            onClick={onClose}
            className="flex-1 h-10 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 cursor-pointer hover:bg-slate-50 transition"
          >
            Cancel
          </button>
          <button
            onClick={() => onConfirm(Number(days))}
            disabled={!days || Number(days) < 1 || isPending}
            className="flex-1 h-10 bg-amber-600 text-white rounded-lg text-sm font-semibold disabled:opacity-50 cursor-pointer hover:bg-amber-700 transition"
          >
            {isPending ? "Deleting…" : `Delete logs older than ${days} days`}
          </button>
        </div>
      </div>
    </div>
  );
};

const LEVEL_TO_STATUS: Record<string, string> = {
  WARN: "WARNING",
  ERROR: "ERROR",
  OK: "SUCCESS",
};

const parseContext = (contextStr?: string) => {
  if (!contextStr) return [];
  // FlowLogger writes lines as `HH:mm:ss LEVEL message`
  return contextStr
    .split("\n")
    .filter(Boolean)
    .map((line, idx) => {
      const match = line.match(/^(\S+)\s+(\S+)\s+(.*)$/);

      return {
        id: idx,
        timestamp: match?.[1] ?? "",
        level: LEVEL_TO_STATUS[match?.[2] ?? ""] ?? "INFO",
        message: match?.[3] ?? line,
      };
    });
};

const ExpandedLogDetail = ({ id, initialLog }: { id: number; initialLog: any }) => {
  const { data: detailedLog, isLoading, isError, error } = useErrorLog(id);
  const [showTechnical, setShowTechnical] = useState(false);

  const log = detailedLog || initialLog;

  if (isLoading) {
    return (
      <div className="py-6 text-xs text-slate-400 animate-pulse">
        Loading full details…
      </div>
    );
  }

  if (isError) {
    return (
      <div className="py-4 px-4 bg-rose-50 border border-rose-100 rounded-lg text-xs text-rose-700">
        <div>Couldn't load the full details for this log.</div>
        <div className="text-[11px] text-rose-500 mt-1">
          {error instanceof Error ? error.message : "Unknown error"}
        </div>
      </div>
    );
  }

  const getStatusDot = (status: string) => {
    const s = (status || "").toUpperCase();
    if (s === "SUCCESS" || s === "OK") return "bg-emerald-500";
    if (s === "WARNING" || s === "WARN") return "bg-amber-500";
    if (s === "FAILED" || s === "ERROR" || s === "FAIL") return "bg-rose-500";
    return "bg-slate-300";
  };

  let parsedTimelineSteps: { time: string; status: string; description: string }[] = [];
  if (log.timeline && Array.isArray(log.timeline) && log.timeline.length > 0) {
    parsedTimelineSteps = log.timeline.map((step: any) => ({
      time: step.time || "",
      status: step.status || "INFO",
      description: step.description || "",
    }));
  } else {
    const rawString = log.rawLogs || log.context;
    const steps = parseContext(rawString);
    parsedTimelineSteps = steps.map((step) => ({
      time: step.timestamp,
      status: step.level,
      description: step.message,
    }));
  }

  let originStr = "";
  if (log.origin) {
    if (typeof log.origin === "object") {
      originStr = `${log.origin.function || "unknown"} in ${log.origin.file || "unknown"} (Line ${log.origin.line ?? "n/a"}, Col ${log.origin.column ?? "n/a"})`;
    } else {
      originStr = String(log.origin);
    }
  }

  return (
    <div className="w-full bg-white border border-slate-200 rounded-xl p-5 text-sm text-slate-700 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
        <span className="text-sm font-semibold text-slate-900">Log #{log.id}</span>
        <span className={statusBadge(log.status)}>
          {log.status} · {getFriendlyStatusLabel(log.status)}
        </span>
      </div>

      {log.supportSummary && (
        <div className="space-y-1.5">
          <p className="text-slate-800">{log.supportSummary.explanation}</p>
          <p className="text-sm font-medium text-blue-700 bg-blue-50 px-3 py-2 rounded-lg border border-blue-100">
            {log.supportSummary.action}
          </p>
        </div>
      )}

      <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs">
        <span className="font-semibold text-slate-800">{getFriendlyAction(log.request)}</span>
        <span className="text-slate-500">
          <span className="text-slate-400">When </span>{formatTime(log.time)}
        </span>
        <span className="text-slate-500">
          <span className="text-slate-400">User </span>
          <span className="font-medium text-slate-700">{getDisplayUser(log)}</span>
        </span>
        <span className="text-slate-500">
          <span className="text-slate-400">IP </span>{log.ip || "n/a"}
        </span>
      </div>

      {parsedTimelineSteps.length > 0 && (
        <div className="space-y-1 max-h-48 overflow-y-auto scrollbar-thin">
          {parsedTimelineSteps.map((step, idx) => (
            <div key={idx} className="flex items-start gap-2 text-xs text-slate-600">
              <span className="text-slate-400 shrink-0 w-14">{step.time}</span>
              <span className={`shrink-0 mt-1 w-1.5 h-1.5 rounded-full ${getStatusDot(step.status)}`} />
              <span className="flex-1 break-all">{step.description}</span>
            </div>
          ))}
        </div>
      )}

      <div className="pt-2 border-t border-slate-100">
        <button
          onClick={() => setShowTechnical(!showTechnical)}
          className="text-xs font-medium text-slate-500 hover:text-slate-700 transition-colors cursor-pointer"
        >
          {showTechnical ? "Hide technical details" : "Show technical details"}
        </button>

        {showTechnical && (
          <div className="mt-3 space-y-1.5 bg-slate-50 p-3 rounded-lg text-xs">
            <p><span className="text-slate-400">Error </span><span className="text-rose-700 font-medium">{log.error || "n/a"}</span> — {log.message}</p>
            {originStr && <p><span className="text-slate-400">Origin </span>{originStr}</p>}
            <p><span className="text-slate-400">Route </span>{log.request || "n/a"}</p>
            <p className="break-all"><span className="text-slate-400">Browser </span>{log.userAgent || log.browser || "n/a"}</p>

            {log.requestBody && Object.keys(log.requestBody).length > 0 && (
              <pre className="bg-slate-950 text-slate-300 rounded-lg p-3 font-mono text-[11px] overflow-x-auto max-h-40 scrollbar-thin">
                <code>{JSON.stringify(log.requestBody, null, 2)}</code>
              </pre>
            )}

            {(log.rawLogs || log.context) && (
              <pre className="bg-slate-900 text-slate-300 rounded-lg p-3 font-mono text-[11px] overflow-x-auto max-h-40 scrollbar-thin whitespace-pre-wrap break-all">
                <code>{log.rawLogs || log.context}</code>
              </pre>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const LogsMain = () => {
  const [filters, setFilters] = useState<LogsFilter>({ page: 1, limit: 50 });
  const [pathSearch, setPathSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [purgeOpen, setPurgeOpen] = useState(false);

  const { data, isLoading, isError } = useErrorLogs(filters);
  const { mutate: deleteOne, isPending: isDeleting } = useDeleteLog();
  const { mutate: clearAll, isPending: isClearing } = useDeleteAllLogs();
  const { mutate: purge, isPending: isPurging } = usePurgeLogs();

  const logs: any[] = data?.data ?? [];
  const total: number = data?.total ?? 0;
  const currentPage: number = data?.page ?? 1;
  const limit: number = data?.limit ?? 50;
  const totalPages = Math.ceil(total / limit);

  const applyFilters = () => {
    setFilters((prev) => ({
      ...prev,
      page: 1,
      path: pathSearch || undefined,
      statusCode: statusFilter ? Number(statusFilter) : undefined,
    }));
  };

  const resetFilters = () => {
    setPathSearch("");
    setStatusFilter("");
    setFilters({ page: 1, limit: 50 });
  };

  const setPage = (p: number) => setFilters((prev) => ({ ...prev, page: p }));

  const toggleRow = (id: number) =>
    setExpandedId((prev) => (prev === id ? null : id));

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-semibold text-slate-900">
              Error logs
            </h1>
            {total > 0 && (
              <span className="px-2.5 py-0.5 bg-rose-50 text-rose-600 border border-rose-100 rounded-full text-[10px] font-semibold uppercase tracking-wide">
                {total} total
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-1">
            A record of errors and failed actions that happened while people were using the system
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setPurgeOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 h-9 border border-amber-200 bg-amber-50 rounded-lg text-xs font-medium text-amber-700 hover:bg-amber-100 transition cursor-pointer"
          >
            <RotateCcw size={13} />
            Clean up old logs
          </button>

          {confirmClear ? (
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-medium text-rose-600">
                Delete all logs?
              </span>
              <button
                onClick={() =>
                  clearAll(undefined, { onSettled: () => setConfirmClear(false) })
                }
                disabled={isClearing}
                className="px-3 h-9 bg-rose-600 text-white rounded-lg text-xs font-medium cursor-pointer hover:bg-rose-700 disabled:opacity-50 transition"
              >
                {isClearing ? "Deleting…" : "Yes, delete all"}
              </button>
              <button
                onClick={() => setConfirmClear(false)}
                className="px-3 h-9 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 cursor-pointer hover:bg-slate-50 transition"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => setConfirmClear(true)}
              className="inline-flex items-center gap-1.5 px-3 h-9 border border-rose-200 bg-rose-50 rounded-lg text-xs font-medium text-rose-700 hover:bg-rose-100 transition cursor-pointer"
            >
              <Trash2 size={13} />
              Delete all logs
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-end gap-3 p-4 bg-white border border-slate-200 rounded-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
          <input
            type="text"
            placeholder="Search by page or path…"
            value={pathSearch}
            onChange={(e) => setPathSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && applyFilters()}
            className="pl-9 pr-3 h-10 border border-slate-300 rounded-lg text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 w-56"
          />
        </div>

        <div className="relative">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={13} />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="appearance-none pl-9 pr-6 h-10 border border-slate-300 rounded-lg text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer bg-white"
          >
            <option value="">All results</option>
            <option value="400">Bad request (400)</option>
            <option value="401">Not signed in (401)</option>
            <option value="403">Access denied (403)</option>
            <option value="404">Not found (404)</option>
            <option value="500">Server error (500)</option>
          </select>
        </div>

        <button
          onClick={applyFilters}
          className="px-4 h-10 bg-blue-600 text-white rounded-lg text-sm font-medium cursor-pointer hover:bg-blue-700 transition"
        >
          Apply
        </button>
        <button
          onClick={resetFilters}
          className="px-4 h-10 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 cursor-pointer hover:bg-slate-50 transition"
        >
          Reset
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wide text-slate-400 border-b border-slate-200">
                <th className="p-4 pl-5 w-16">Log #</th>
                <th className="p-4 w-28">Status</th>
                <th className="p-4">Issue</th>
                <th className="p-4">What happened</th>
                <th className="p-4">What they were doing</th>
                <th className="p-4">User</th>
                <th className="p-4">When</th>
                <th className="p-4 pr-5 w-20 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                <tr>
                  <td colSpan={8} className="py-16">
                    <Spinner />
                  </td>
                </tr>
              ) : isError ? (
                <tr>
                  <td colSpan={8} className="py-16">
                    <ErrorState />
                  </td>
                </tr>
              ) : logs.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="py-16 text-center text-sm font-medium text-slate-500"
                  >
                    No error logs found
                  </td>
                </tr>
              ) : (
                logs.map((log: any) => (
                  <Fragment key={log.id}>
                    <tr
                      onClick={() => toggleRow(log.id)}
                      className="hover:bg-blue-50/40 transition-colors cursor-pointer"
                    >
                      <td className="p-4 pl-5 text-xs font-mono text-slate-400">
                        #{log.id}
                      </td>
                      <td className="p-4">
                        <span className={statusBadge(log.status)}>
                          {log.status} · {getFriendlyStatusLabel(log.status)}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-1.5">
                          <AlertTriangle
                            size={12}
                            className="text-rose-400 shrink-0"
                          />
                          <span
                            className="text-xs font-medium text-slate-700 truncate max-w-36"
                            title={log.error}
                          >
                            {getFriendlyErrorType(log.error)}
                          </span>
                        </div>
                      </td>
                      <td className="p-4 text-xs text-slate-600 max-w-56 truncate" title={log.message}>
                        {log.supportSummary?.explanation ?? log.message}
                      </td>
                      <td className="p-4">
                        <div className="flex flex-col">
                          <span className="text-xs font-medium text-slate-800">
                            {getFriendlyAction(log.request)}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400 truncate max-w-48 mt-0.5">
                            {log.request}
                          </span>
                        </div>
                      </td>
                      <td className="p-4 text-xs text-slate-500">
                        {getDisplayUser(log) === "Guest" ? (
                          <span className="text-slate-400 italic">Guest</span>
                        ) : (
                          <div className="flex items-center gap-1">
                            <User size={11} className="text-slate-300" />
                            {getDisplayUser(log)}
                          </div>
                        )}
                      </td>
                      <td className="p-4 text-xs text-slate-400 whitespace-nowrap">
                        <div className="flex items-center gap-1">
                          <Clock size={11} className="text-slate-300" />
                          {formatTime(log.time)}
                        </div>
                      </td>
                      <td className="p-4 pr-5">
                        <div className="flex items-center gap-1.5 justify-end">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteOne(log.id);
                            }}
                            disabled={isDeleting}
                            title="Delete log"
                            className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition-all cursor-pointer disabled:opacity-50"
                          >
                            <Trash2 size={12} />
                          </button>
                          {expandedId === log.id ? (
                            <ChevronUp size={14} className="text-slate-400" />
                          ) : (
                            <ChevronDown size={14} className="text-slate-400" />
                          )}
                        </div>
                      </td>
                    </tr>

                    {expandedId === log.id && (
                      <tr key={`${log.id}-detail`} className="bg-slate-50/75 border-b border-slate-200">
                        <td colSpan={8} className="px-5 py-4">
                          <ExpandedLogDetail id={log.id} initialLog={log} />
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="md:hidden p-4 space-y-3">
          {isLoading ? (
            <Spinner />
          ) : logs.length === 0 ? (
            <p className="text-center text-sm font-medium text-slate-500 py-8">
              No error logs found
            </p>
          ) : (
            logs.map((log: any) => {
              const isExpanded = expandedId === log.id;
              return (
                <div
                  key={log.id}
                  onClick={() => toggleRow(log.id)}
                  className="border border-slate-200 rounded-xl p-4 space-y-3 bg-white hover:bg-slate-50/50 cursor-pointer transition-colors"
                >
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={statusBadge(log.status)}>
                        {log.status} · {getFriendlyStatusLabel(log.status)}
                      </span>
                      <span className="text-xs font-medium text-slate-800">
                        {getFriendlyAction(log.request)}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteOne(log.id);
                        }}
                        disabled={isDeleting}
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer disabled:opacity-50"
                      >
                        <Trash2 size={12} />
                      </button>
                      <span className="text-slate-400 p-1">
                        {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600">
                    {log.supportSummary?.explanation ?? log.message}
                  </p>
                  <div className="bg-slate-50 rounded-lg p-2.5 space-y-1.5 border border-slate-100">
                    <div className="flex gap-2 text-[11px]">
                      <span className="font-medium text-slate-400 shrink-0">
                        Issue
                      </span>
                      <span className="font-medium text-slate-500 break-all">
                        {getFriendlyErrorType(log.error)} · {log.request}
                      </span>
                    </div>
                    <div className="flex gap-2 text-[11px]">
                      <span className="font-medium text-slate-400 shrink-0">
                        User
                      </span>
                      <span className="font-medium text-slate-600">
                        {getDisplayUser(log)}
                      </span>
                    </div>
                    <div className="flex gap-2 text-[11px]">
                      <span className="font-medium text-slate-400 shrink-0">
                        When
                      </span>
                      <span className="font-medium text-slate-600">
                        {formatTime(log.time)}
                      </span>
                    </div>
                  </div>

                  {isExpanded && (
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="border-t border-slate-200 pt-3 mt-3 cursor-default"
                    >
                      <ExpandedLogDetail id={log.id} initialLog={log} />
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100 bg-slate-50/50">
            <p className="text-xs text-slate-500">
              Page {currentPage} of {totalPages} · {total} entries
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setPage(currentPage - 1)}
                disabled={currentPage <= 1}
                className="px-3 h-9 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 cursor-pointer hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                Previous
              </button>
              <button
                onClick={() => setPage(currentPage + 1)}
                disabled={currentPage >= totalPages}
                className="px-3 h-9 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 cursor-pointer hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {purgeOpen && (
        <PurgeModal
          onClose={() => setPurgeOpen(false)}
          onConfirm={(days) =>
            purge(days, { onSettled: () => setPurgeOpen(false) })
          }
          isPending={isPurging}
        />
      )}
    </div>
  );
};

export default LogsMain;
