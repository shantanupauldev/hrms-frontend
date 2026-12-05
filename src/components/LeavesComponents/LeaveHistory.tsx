import { useEffect, useState } from "react";
import Spinner from "../ui/Spinner";
import ErrorState from "../ui/ErrorState";
import { useGetLeaveHistory } from "@/hooks/useLeave";
import { getRouteApi } from "@tanstack/react-router";
import {
  History,
  Calendar,
  Search,
  ArrowLeft,
  MessageSquare,
  UserCheck,
  ChevronRight,
  Clock,
} from "lucide-react";

const routeApi = getRouteApi("/_pathlessLeaves/leave-history/$empId");

const formatApprovalMeta = (leave: any) => {
  if (!leave.approvedBy || !leave.approvedAt) return null;
  const verb = leave.status === "REJECTED" ? "Rejected" : "Approved";
  const when = new Date(leave.approvedAt).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  return `${verb} by ${leave.approvedBy.name} · ${when}`;
};

const statusBadge = (status: string) => {
  const base =
    "px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide border";
  switch (status) {
    case "APPROVED":
      return `${base} bg-emerald-50 text-emerald-600 border-emerald-100`;
    case "REJECTED":
      return `${base} bg-rose-50 text-rose-600 border-rose-100`;
    default:
      return `${base} bg-amber-50 text-amber-600 border-amber-100`;
  }
};

const LeaveHistory = () => {
  const empId = routeApi.useLoaderData();
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [page, setPage] = useState(1);
  const limit = 10;

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchTerm), 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const { data, isLoading, isError } = useGetLeaveHistory({
    empid: empId,
    page,
    limit,
    status: statusFilter,
    search: debouncedSearch,
  });

  if (isError) return <ErrorState />;

  return (
    <div className="max-w-5xl space-y-4">
      <button
        type="button"
        onClick={() => window.history.back()}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors cursor-pointer"
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <History size={18} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Leave audit trail
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Historical record of all time-off decisions
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
            <div className="relative w-full sm:w-64">
              <Search
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                size={13}
              />
              <input
                type="text"
                placeholder="Filter by type or reason…"
                className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setPage(1);
                }}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
            >
              <option value="ALL">All statuses</option>
              <option value="PENDING">Pending</option>
              <option value="APPROVED">Approved</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>
        </div>

        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                {["Leave type", "Period", "Days", "Status", "Reason & comments"].map(
                  (h, i) => (
                    <th
                      key={h}
                      className={`px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 ${
                        i === 2 || i === 3 ? "text-center" : ""
                      }`}
                    >
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="py-12">
                    <Spinner />
                  </td>
                </tr>
              ) : !data?.data?.length ? (
                <tr>
                  <td colSpan={5} className="py-16 text-center">
                    <Clock className="mx-auto text-slate-300 mb-3" size={28} />
                    <p className="text-sm font-medium text-slate-500">
                      No leave history found
                    </p>
                  </td>
                </tr>
              ) : (
                data?.data?.map((leave: any) => (
                  <tr
                    key={leave.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="px-6 py-3">
                      <div className="font-medium text-slate-700 capitalize">
                        {leave.leaveType.toLowerCase().replace("_", " ")}
                      </div>
                      <div className="text-xs text-slate-400">
                        #{leave.id ? String(leave.id).slice(-4) : "N/A"}
                      </div>
                    </td>

                    <td className="px-6 py-3">
                      <div className="flex items-center gap-2 text-slate-600 text-xs">
                        <Calendar size={14} className="text-slate-300" />
                        <span>{leave.startDate}</span>
                        <ChevronRight size={12} className="text-slate-300" />
                        <span>{leave.endDate}</span>
                      </div>
                    </td>

                    <td className="px-6 py-3 text-center font-semibold text-slate-700">
                      {leave.totalDays}
                    </td>

                    <td className="px-6 py-3 text-center">
                      <span className={statusBadge(leave.status)}>
                        {leave.status}
                      </span>
                    </td>

                    <td className="px-6 py-3">
                      <div className="space-y-2 max-w-sm">
                        <div className="flex items-start gap-2 text-slate-500 text-xs leading-relaxed">
                          <MessageSquare
                            size={14}
                            className="shrink-0 mt-0.5 text-slate-300"
                          />
                          <span className="truncate" title={leave.reason}>
                            {leave.reason}
                          </span>
                        </div>
                        {leave.approverComment && (
                          <div className="flex items-start gap-2 text-blue-600 text-[11px] font-medium bg-blue-50 p-2 rounded-lg border border-blue-100">
                            <UserCheck size={14} className="shrink-0" />
                            <span>{leave.approverComment}</span>
                          </div>
                        )}
                        {formatApprovalMeta(leave) && (
                          <p className="text-[11px] text-slate-400 font-medium">
                            {formatApprovalMeta(leave)}
                          </p>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="lg:hidden p-4 space-y-3">
          {isLoading ? (
            <Spinner />
          ) : !data?.data?.length ? (
            <p className="py-8 text-center text-sm font-medium text-slate-500">
              No leave history found
            </p>
          ) : (
            data?.data?.map((leave: any) => (
              <div
                key={leave.id}
                className="bg-white border border-slate-200 rounded-xl p-4"
              >
                <div className="flex justify-between items-start mb-3">
                  <span className="text-sm font-semibold text-slate-800 capitalize">
                    {leave.leaveType.toLowerCase().replace("_", " ")}
                  </span>
                  <span className={statusBadge(leave.status)}>
                    {leave.status}
                  </span>
                </div>

                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 space-y-2 mb-3">
                  <div className="flex justify-between text-[11px]">
                    <span className="font-medium text-slate-400">Period</span>
                    <span className="font-medium text-slate-700">
                      {leave.startDate} – {leave.endDate}
                    </span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="font-medium text-slate-400">
                      Total days
                    </span>
                    <span className="font-semibold text-slate-900">
                      {leave.totalDays}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs text-slate-500 italic">
                    “{leave.reason}”
                  </p>
                  {leave.approverComment && (
                    <p className="text-xs text-blue-700 font-medium bg-blue-50 p-2 rounded-lg border border-blue-100">
                      Reviewer: {leave.approverComment}
                    </p>
                  )}
                  {formatApprovalMeta(leave) && (
                    <p className="text-[11px] text-slate-400 font-medium">
                      {formatApprovalMeta(leave)}
                    </p>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="px-6 py-3 bg-slate-50/60 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-3">
          <span className="text-xs text-slate-500">
            {data?.total || 0} record{(data?.total ?? 0) === 1 ? "" : "s"} ·
            Page {data?.page || 1} of {data?.totalPages || 1}
          </span>

          <div className="flex items-center gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
            >
              Previous
            </button>
            <button
              disabled={!data?.totalPages || page >= data.totalPages}
              onClick={() => setPage((prev) => prev + 1)}
              className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaveHistory;
