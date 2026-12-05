import { useMemo, useState } from "react";
import { getRouteApi, Link } from "@tanstack/react-router";
import Spinner from "../ui/Spinner";
import { useMonthlyAttendanceSummary } from "@/hooks/useAttendance";
import {
  CalendarDays,
  ArrowLeft,
  Clock,
  Hash,
  CalendarSearch,
} from "lucide-react";

const routeApi = getRouteApi("/attendance-record-monthly/$empId");

const MONTHS = [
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

const selectCls =
  "w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer";
const labelCls = "block text-xs font-medium text-slate-600 mb-1.5";

const ShowMonthlyRecord = () => {
  const empId = routeApi.useLoaderData();
  const today = new Date();
  const defaultMonth = today.getMonth() + 1;
  const defaultYear = today.getFullYear();

  const [month, setMonth] = useState<number>(defaultMonth);
  const [year, setYear] = useState<number>(defaultYear);

  const yearOptions = useMemo(() => {
    const start = defaultYear - 5;
    const end = defaultYear + 1;
    const years: number[] = [];
    for (let y = start; y <= end; y++) years.push(y);
    return years.reverse();
  }, [defaultYear]);

  const { data, isLoading, isFetching } = useMonthlyAttendanceSummary(
    empId,
    month,
    year,
  );

  if (isLoading) return <Spinner />;

  return (
    <div className="max-w-5xl space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900">
            Monthly Attendance Summary
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Analyze monthly performance and hours
          </p>
        </div>
        <Link
          to="/attendance"
          className="inline-flex items-center gap-1.5 px-4 h-10 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50 transition w-fit"
        >
          <ArrowLeft size={16} /> Back to attendance
        </Link>
      </div>

      <div className="bg-white p-4 border border-slate-200 rounded-xl">
        <div className="flex flex-wrap items-end gap-4">
          <div className="min-w-40">
            <label className={labelCls}>Month</label>
            <select
              className={selectCls}
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
            >
              {MONTHS.map((m, index) => (
                <option key={m} value={index + 1}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-28">
            <label className={labelCls}>Year</label>
            <select
              className={selectCls}
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
            >
              {yearOptions.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          {isFetching && (
            <div className="flex items-center gap-2 text-blue-600 animate-pulse h-10">
              <div className="h-1.5 w-1.5 bg-blue-600 rounded-full" />
              <span className="text-xs font-medium">Refreshing…</span>
            </div>
          )}
        </div>
      </div>

      {!data ? (
        <div className="flex flex-col items-center justify-center py-16 bg-white border border-dashed border-slate-300 rounded-xl">
          <CalendarSearch size={32} className="text-slate-300 mb-3" />
          <p className="text-sm font-medium text-slate-500">
            No summary found for this period
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 border border-slate-200 rounded-xl flex items-center gap-4">
            <div className="h-11 w-11 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center shrink-0">
              <Hash size={20} />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Employee ID</p>
              <p className="text-lg font-bold text-slate-900">
                {data.employeeId}
              </p>
            </div>
          </div>

          <div className="bg-white p-4 border border-slate-200 rounded-xl flex items-center gap-4">
            <div className="h-11 w-11 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <CalendarDays size={20} />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">
                Report period
              </p>
              <p className="text-lg font-bold text-slate-900">
                {MONTHS[data.month - 1]}, {data.year}
              </p>
            </div>
          </div>

          <div className="md:col-span-2 bg-gradient-to-r from-blue-600 to-indigo-600 p-6 rounded-xl text-white flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                <Clock size={24} />
              </div>
              <div>
                <p className="text-xs font-medium text-blue-100">
                  Total working hours
                </p>
                <p className="text-2xl md:text-3xl font-bold">
                  {data.totalWorkingHoursHHMM}
                </p>
              </div>
            </div>
            <div className="bg-white/15 px-4 py-2 rounded-lg text-center">
              <p className="text-[11px] font-medium text-blue-100">Status</p>
              <p className="text-sm font-semibold">Records finalized</p>
            </div>
          </div>
        </div>
      )}

      <p className="text-center text-xs text-slate-400">
        Generated on {new Date().toLocaleDateString()}
      </p>
    </div>
  );
};

export default ShowMonthlyRecord;
