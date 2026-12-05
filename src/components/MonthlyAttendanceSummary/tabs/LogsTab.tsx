import { useMemo, useState } from "react";
import { useMonthlySummaryStore } from "@/components/store/monthlySummaryView.store";
import { useAllLogs, useFailedLogs, useDeleteLog } from "@/hooks/useMonthlySummary";
import ErrorState from "@/components/ui/ErrorState";
import Pagination from "@/components/ui/Pagination";
import { FiTrash2, FiAlertCircle, FiCheckCircle, FiSearch, FiCalendar, FiX } from "react-icons/fi";
import { BiHistory, BiChevronDown } from "react-icons/bi";

const STATUS_STYLE: Record<string, string> = {
  SENT: "bg-emerald-50 text-emerald-700 border-emerald-100",
  FAILED: "bg-rose-50 text-rose-700 border-rose-100",
  SKIPPED: "bg-amber-50 text-amber-700 border-amber-100",
};

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const currentYear = new Date().getFullYear();
const YEARS = [currentYear - 2, currentYear - 1, currentYear, currentYear + 1];

const LogsTab = () => {
  const {
    showFailedOnly, setShowFailedOnly,
    logsMonthFilter, setLogsMonthFilter,
    logsYearFilter, setLogsYearFilter,
  } = useMonthlySummaryStore();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const allLogsQuery = useAllLogs(undefined, logsMonthFilter ?? undefined, logsYearFilter ?? undefined);
  const failedLogsQuery = useFailedLogs(logsMonthFilter ?? undefined, logsYearFilter ?? undefined);
  const { mutate: deleteLog, isPending: deleting, variables: deletingId } =
    useDeleteLog();

  const activeQuery = showFailedOnly ? failedLogsQuery : allLogsQuery;
  const { isLoading, isError } = activeQuery;
  const logs: any[] = activeQuery.data ?? [];

  const filtered = useMemo(() => {
    if (!search.trim()) return logs;
    const q = search.toLowerCase();
    return logs.filter(
      (log) =>
        log.employeeName?.toLowerCase().includes(q) ||
        String(log.employeeId).includes(q) ||
        String(log.id).includes(q),
    );
  }, [logs, search]);

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page, pageSize]);

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleFailedToggle = (checked: boolean) => {
    setShowFailedOnly(checked);
    setPage(1);
  };

  const handleMonthFilter = (value: string) => {
    setLogsMonthFilter(value ? Number(value) : null);
    setPage(1);
  };

  const handleYearFilter = (value: string) => {
    setLogsYearFilter(value ? Number(value) : null);
    setPage(1);
  };

  const clearPeriodFilter = () => {
    setLogsMonthFilter(null);
    setLogsYearFilter(null);
    setPage(1);
  };

  const hasPeriodFilter = logsMonthFilter !== null || logsYearFilter !== null;

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 bg-slate-50/50 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
            <BiHistory size={16} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900">
              Email History
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">
              Every monthly summary email that's been sent
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative w-full sm:w-auto">
            <FiSearch
              size={13}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search by employee name or ID"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-8 pr-3 py-1.5 border border-slate-300 rounded-lg text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 w-full sm:w-56"
            />
          </div>

          <div className="flex items-center gap-1.5 bg-white border border-slate-300 rounded-lg pl-2.5 pr-1.5 py-1.5 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition">
            <FiCalendar size={13} className="text-slate-400 shrink-0" />
            <div className="relative">
              <select
                value={logsMonthFilter ?? ""}
                onChange={(e) => handleMonthFilter(e.target.value)}
                className="appearance-none border-0 bg-transparent pl-1 pr-5 py-0 text-sm font-medium text-slate-600 cursor-pointer outline-none"
              >
                <option value="">All months</option>
                {MONTHS.map((m, i) => (
                  <option key={m} value={i + 1}>{m}</option>
                ))}
              </select>
              <BiChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" size={14} />
            </div>
            <span className="text-slate-200">|</span>
            <div className="relative">
              <select
                value={logsYearFilter ?? ""}
                onChange={(e) => handleYearFilter(e.target.value)}
                className="appearance-none border-0 bg-transparent pl-1 pr-5 py-0 text-sm font-medium text-slate-600 cursor-pointer outline-none"
              >
                <option value="">All years</option>
                {YEARS.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
              <BiChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" size={14} />
            </div>
            {hasPeriodFilter && (
              <button
                type="button"
                onClick={clearPeriodFilter}
                title="Clear period filter"
                className="p-1 rounded-md text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors cursor-pointer"
              >
                <FiX size={13} />
              </button>
            )}
          </div>

          {/* Failed only toggle */}
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showFailedOnly}
              onChange={(e) => handleFailedToggle(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 accent-rose-500 cursor-pointer"
            />
            <span className="text-sm font-medium text-slate-600 flex items-center gap-1">
              <FiAlertCircle size={12} className="text-rose-500" />
              Only show failed
            </span>
          </label>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-40">
          <div className="h-6 w-6 border-2 border-slate-200 border-t-blue-500 rounded-full animate-spin" />
        </div>
      ) : isError ? (
        <ErrorState />
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-14 text-slate-400">
          <FiCheckCircle size={28} className="mb-2 text-slate-300" />
          <p className="text-sm font-semibold">
            {search
              ? "No emails match your search"
              : showFailedOnly
                ? "No failed emails"
                : "No emails sent yet"}
          </p>
        </div>
      ) : (
        <>
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/40">
                  {[
                    "ID",
                    "Employee",
                    "Period",
                    "Status",
                    "Sent At",
                    "Error",
                    "",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left px-5 py-3 text-xs font-semibold text-slate-400 whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginated.map((log: any) => {
                  const isDel = deleting && deletingId === log.id;
                  return (
                    <tr
                      key={log.id}
                      className="border-b border-slate-50 hover:bg-slate-50/60 transition-colors"
                    >
                      <td className="px-5 py-3 text-slate-400 font-mono text-xs">
                        #{log.id}
                      </td>
                      <td className="px-5 py-3 font-semibold text-slate-700 whitespace-nowrap">
                        {log.employeeName ?? `#${log.employeeId}`}
                      </td>
                      <td className="px-5 py-3 text-slate-500 whitespace-nowrap">
                        {log.month}/{log.year}
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${
                            STATUS_STYLE[log.status] ??
                            "bg-slate-100 text-slate-500 border-slate-200"
                          }`}
                        >
                          {log.status}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-slate-500 whitespace-nowrap">
                        {log.sentAt
                          ? new Date(log.sentAt).toLocaleString()
                          : "—"}
                      </td>
                      <td className="px-5 py-3 text-rose-500 max-w-50 truncate" title={log.error ?? undefined}>
                        {log.error ?? "—"}
                      </td>
                      <td className="px-5 py-3">
                        <button
                          type="button"
                          onClick={() => deleteLog(log.id)}
                          disabled={isDel}
                          title="Delete this record so the email can be sent again"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors disabled:opacity-40 cursor-pointer"
                        >
                          <FiTrash2 size={13} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="md:hidden divide-y divide-slate-100">
            {paginated.map((log: any) => {
              const isDel = deleting && deletingId === log.id;
              return (
                <div key={log.id} className="px-5 py-3 space-y-1.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-700 text-sm truncate">
                        {log.employeeName ?? `#${log.employeeId}`}
                      </p>
                      <p className="text-xs text-slate-400 font-mono mt-0.5">
                        #{log.id} · {log.month}/{log.year}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${
                          STATUS_STYLE[log.status] ??
                          "bg-slate-100 text-slate-500 border-slate-200"
                        }`}
                      >
                        {log.status}
                      </span>
                      <button
                        type="button"
                        onClick={() => deleteLog(log.id)}
                        disabled={isDel}
                        title="Delete this record so the email can be sent again"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors disabled:opacity-40 cursor-pointer"
                      >
                        <FiTrash2 size={13} />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500">
                    Sent: {log.sentAt ? new Date(log.sentAt).toLocaleString() : "—"}
                  </p>
                  {log.error && (
                    <p className="text-xs text-rose-500 truncate" title={log.error}>
                      {log.error}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      {filtered.length > 0 && (
        <Pagination
          page={page}
          pageSize={pageSize}
          total={filtered.length}
          onPageChange={setPage}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setPage(1);
          }}
          itemLabel="emails"
        />
      )}
    </div>
  );
};

export default LogsTab;
