import { useState } from "react";
import Spinner from "../ui/Spinner";
import ErrorState from "../ui/ErrorState";
import { useCarryForwardHistory } from "@/hooks/useLeave";
import { getRouteApi } from "@tanstack/react-router";
import { ArrowLeft, CalendarClock, Clock, TrendingUp } from "lucide-react";

const routeApi = getRouteApi("/_pathlessLeaves/carry-forward-history/$empId");

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const formatDate = (value: string | null) => {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const CarryForwardHistory = () => {
  const empId = routeApi.useLoaderData();
  const [page, setPage] = useState(1);
  const limit = 12;

  const { data, isLoading, isError } = useCarryForwardHistory({
    empid: empId,
    page,
    limit,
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
              <CalendarClock size={18} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Carry forward history
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {data?.employee?.name ?? "Employee"} ·{" "}
                {data?.employee?.employeeCode ?? "—"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg">
            <div className="h-8 w-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
              <TrendingUp size={14} />
            </div>
            <div>
              <p className="text-[11px] font-medium text-slate-400 leading-none">
                Carry forward started
              </p>
              <p className="text-sm font-bold text-slate-900 leading-none mt-1">
                {isLoading ? "…" : formatDate(data?.startDate ?? null)}
              </p>
            </div>
          </div>
        </div>

        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                {[
                  "Month",
                  "Added",
                  "Carried forward total",
                  "Balance after",
                  "Recorded on",
                ].map((h, i) => (
                  <th
                    key={h}
                    className={`px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 ${
                      i > 0 ? "text-center" : ""
                    }`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="py-12">
                    <Spinner />
                  </td>
                </tr>
              ) : !data?.history?.length ? (
                <tr>
                  <td colSpan={5} className="py-16 text-center">
                    <Clock className="mx-auto text-slate-300 mb-3" size={28} />
                    <p className="text-sm font-medium text-slate-500">
                      No carry forward history found
                    </p>
                  </td>
                </tr>
              ) : (
                data.history.map((record: any) => (
                  <tr
                    key={record.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="px-6 py-3 font-medium text-slate-700">
                      {MONTH_NAMES[record.month - 1] ?? record.month}{" "}
                      {record.year}
                    </td>
                    <td className="px-6 py-3 text-center font-semibold text-emerald-600">
                      +{record.amount}
                    </td>
                    <td className="px-6 py-3 text-center text-slate-700">
                      {record.carriedForwardTotal}
                    </td>
                    <td className="px-6 py-3 text-center text-slate-700">
                      {record.balanceAfter}
                    </td>
                    <td className="px-6 py-3 text-center text-xs text-slate-400">
                      {formatDate(record.createdAt)}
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
          ) : !data?.history?.length ? (
            <p className="py-8 text-center text-sm font-medium text-slate-500">
              No carry forward history found
            </p>
          ) : (
            data.history.map((record: any) => (
              <div
                key={record.id}
                className="bg-white border border-slate-200 rounded-xl p-4"
              >
                <div className="flex justify-between items-start mb-3">
                  <span className="text-sm font-semibold text-slate-800">
                    {MONTH_NAMES[record.month - 1] ?? record.month}{" "}
                    {record.year}
                  </span>
                  <span className="text-xs font-semibold text-emerald-600">
                    +{record.amount}
                  </span>
                </div>

                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 space-y-2">
                  <div className="flex justify-between text-[11px]">
                    <span className="font-medium text-slate-400">
                      Carried forward total
                    </span>
                    <span className="font-semibold text-slate-900">
                      {record.carriedForwardTotal}
                    </span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="font-medium text-slate-400">
                      Balance after
                    </span>
                    <span className="font-semibold text-slate-900">
                      {record.balanceAfter}
                    </span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="font-medium text-slate-400">
                      Recorded on
                    </span>
                    <span className="font-medium text-slate-700">
                      {formatDate(record.createdAt)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="px-6 py-3 bg-slate-50/60 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-3">
          <span className="text-xs text-slate-500">
            {data?.pagination?.total || 0} record
            {(data?.pagination?.total ?? 0) === 1 ? "" : "s"} · Page{" "}
            {data?.pagination?.page || 1} of {data?.pagination?.totalPages || 1}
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
              disabled={
                !data?.pagination?.totalPages ||
                page >= data.pagination.totalPages
              }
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

export default CarryForwardHistory;
