import { useAttendanceByEmpId, useSubmitWfhTask } from "@/hooks/useAttendance";
import { useSelfEmpDetails } from "@/hooks/useEmp";
import { formatTo12Hour } from "@/Utility/formatTime";
import Spinner from "../ui/Spinner";
import { Clock, Calendar, Timer, Tag, ClipboardCheck } from "lucide-react";
import { useState } from "react";
import WfhTaskModal from "./WfhTaskModal";

const getLastClockOut = (times?: string[] | null) =>
  times && times.length ? times[times.length - 1] : null;

const statusClassMap: Record<string, string> = {
  PRESENT: "bg-emerald-50 text-emerald-600 border-emerald-100",
  FULL_DAY: "bg-emerald-50 text-emerald-600 border-emerald-100",
  HALF_DAY: "bg-amber-50 text-amber-600 border-amber-100",
  ABSENT: "bg-rose-50 text-rose-600 border-rose-100",
  WEEK_OFF: "bg-slate-100 text-slate-500 border-slate-200",
  HOLIDAY: "bg-violet-50 text-violet-600 border-violet-100",
  WORK_FROM_HOME: "bg-sky-50 text-sky-600 border-sky-100",
  LEAVE: "bg-amber-50 text-amber-600 border-amber-100",
};

const getDisplayStatus = (record: any) =>
  record.status && record.status !== "WORKING_DAY"
    ? record.status
    : record.workStatus;

const DAY_TYPE_OVERRIDES = ["HOLIDAY", "WEEK_OFF", "LEAVE"];
const PRESENCE_STATUSES = ["PRESENT", "HALF_DAY"];

// A holiday/week-off/leave day the employee still clocked in on should show
// both — the day's nature and that they were actually present — instead of
// only the day type, which otherwise hides real attendance.
const getDisplayStatuses = (record: any): string[] => {
  const primary = getDisplayStatus(record);
  if (
    (DAY_TYPE_OVERRIDES.includes(primary) || primary === "WORK_FROM_HOME") &&
    PRESENCE_STATUSES.includes(record.workStatus)
  ) {
    return [primary, record.workStatus];
  }
  return [primary];
};

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const MONTHS = [
  { value: 1, label: "January" },
  { value: 2, label: "February" },
  { value: 3, label: "March" },
  { value: 4, label: "April" },
  { value: 5, label: "May" },
  { value: 6, label: "June" },
  { value: 7, label: "July" },
  { value: 8, label: "August" },
  { value: 9, label: "September" },
  { value: 10, label: "October" },
  { value: 11, label: "November" },
  { value: 12, label: "December" },
];

const currentYear = new Date().getFullYear();
const YEARS = Array.from({ length: 5 }, (_, i) => currentYear - i);

const selectCls =
  "h-9 px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer";

const MyRecord = () => {
  const { data: emp, isLoading: empLoading } = useSelfEmpDetails();
  const employeeId = emp?.employee?.id;

  const [month, setMonth] = useState<number>(new Date().getMonth() + 1);
  const [year, setYear] = useState<number>(currentYear);

  const { data, isLoading } = useAttendanceByEmpId(employeeId, month, year);
  const { mutate: submitTask, isPending: submittingTask } = useSubmitWfhTask();
  const [showWfhTaskModal, setShowWfhTaskModal] = useState(false);

  const submitWfhTask = (dailyUpdate: string) => {
    if (!employeeId) return;
    submitTask(
      { employeeId, dailyUpdate },
      { onSuccess: () => setShowWfhTaskModal(false) },
    );
  };

  const MonthYearFilter = () => (
    <div className="flex flex-wrap items-center gap-2 p-4 border-b border-slate-100">
      <select
        value={month}
        onChange={(e) => setMonth(Number(e.target.value))}
        className={selectCls}
      >
        {MONTHS.map((m) => (
          <option key={m.value} value={m.value}>
            {m.label}
          </option>
        ))}
      </select>
      <select
        value={year}
        onChange={(e) => setYear(Number(e.target.value))}
        className={selectCls}
      >
        {YEARS.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>
    </div>
  );

  if (empLoading || isLoading) return <Spinner />;

  if (!data || data.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <MonthYearFilter />
        <div className="py-16 text-center text-sm font-medium text-slate-500">
          No attendance records for this month
        </div>
      </div>
    );
  }

  const todayStr = new Date().toLocaleDateString("en-CA");

  const sortedData = [...data].sort((a: any, b: any) => {
    const aDate = new Date(a.date).toLocaleDateString("en-CA");
    const bDate = new Date(b.date).toLocaleDateString("en-CA");
    if (aDate === todayStr) return -1;
    if (bDate === todayStr) return 1;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <MonthYearFilter />

      <div className="block md:hidden space-y-3 p-4">
        {sortedData.map((record: any, index: number) => {
          const lastClockOut = getLastClockOut(record.clockOutTimes);
          const isToday =
            new Date(record.date).toLocaleDateString("en-CA") === todayStr;
          const uniqueKey = record.id || `mobile-${record.date}-${index}`;

          return (
            <div
              key={uniqueKey}
              className={`border rounded-xl p-4 ${
                isToday
                  ? "border-blue-200 bg-blue-50/40"
                  : "border-slate-200"
              }`}
            >
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-2">
                  <Calendar size={14} className="text-slate-400" />
                  <span className="font-semibold text-slate-900 text-sm">
                    {formatDate(record.date)}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 flex-wrap justify-end">
                  {getDisplayStatuses(record).map((s) => (
                    <span
                      key={s}
                      className={`px-2.5 py-0.5 text-[10px] font-semibold rounded-full border ${
                        statusClassMap[s] ||
                        "bg-slate-100 text-slate-600 border-slate-200"
                      }`}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-3">
                <div className="flex flex-col">
                  <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                    <Clock size={10} /> In
                  </span>
                  <span className="text-sm font-medium text-slate-700">
                    {record.clockInTime
                      ? formatTo12Hour(record.clockInTime)
                      : "—"}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                    <Clock size={10} /> Out
                  </span>
                  <span className="text-sm font-medium text-slate-700">
                    {lastClockOut ? formatTo12Hour(lastClockOut) : "—"}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                    <Timer size={10} /> Total
                  </span>
                  <span className="text-sm font-medium text-slate-700">
                    {record.formattedWorkingHours}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                    <Tag size={10} /> Day type
                  </span>
                  <span className="text-sm font-medium text-slate-700">
                    {record.dayType || "—"}
                  </span>
                </div>
              </div>

              {isToday && (
                <div className="mt-3 text-[10px] font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded-full w-fit">
                  Current session
                </div>
              )}

              {isToday && record.status === "WORK_FROM_HOME" && !record.dailyUpdate && (
                <button
                  onClick={() => setShowWfhTaskModal(true)}
                  className="mt-3 w-full inline-flex items-center justify-center gap-2 h-10 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition cursor-pointer"
                >
                  <ClipboardCheck size={14} />
                  Submit today’s task
                </button>
              )}
            </div>
          );
        })}
      </div>

      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              {["Date", "Clock in", "Clock out", "Total hours", "Day type"].map(
                (h) => (
                  <th
                    key={h}
                    className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400"
                  >
                    {h}
                  </th>
                ),
              )}
              <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-center">
                Status
              </th>
              <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-center">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sortedData.map((record: any, index: number) => {
              const lastClockOut = getLastClockOut(record.clockOutTimes);
              const isToday =
                new Date(record.date).toLocaleDateString("en-CA") === todayStr;
              const uniqueKey = record.id || `desktop-${record.date}-${index}`;

              return (
                <tr
                  key={uniqueKey}
                  className={`transition-colors hover:bg-slate-50/80 ${
                    isToday ? "bg-blue-50/40" : ""
                  }`}
                >
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-slate-800 text-sm">
                        {formatDate(record.date)}
                      </span>
                      {isToday && (
                        <span className="bg-blue-600 text-[9px] text-white px-1.5 py-0.5 rounded-full font-semibold">
                          TODAY
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-3 text-sm text-slate-600">
                    {record.clockInTime
                      ? formatTo12Hour(record.clockInTime)
                      : "—"}
                  </td>
                  <td className="px-6 py-3 text-sm text-slate-600">
                    {lastClockOut ? formatTo12Hour(lastClockOut) : "—"}
                  </td>
                  <td className="px-6 py-3 text-sm font-mono text-slate-700">
                    {record.formattedWorkingHours}
                  </td>
                  <td className="px-6 py-3 text-xs text-slate-500">
                    {record.dayType}
                  </td>
                  <td className="px-6 py-3 text-center">
                    <div className="flex items-center justify-center gap-1.5 flex-wrap">
                      {getDisplayStatuses(record).map((s) => (
                        <span
                          key={s}
                          className={`px-2.5 py-0.5 text-[10px] font-semibold rounded-full border inline-block ${
                            statusClassMap[s] ||
                            "bg-slate-100 text-slate-600 border-slate-200"
                          }`}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-3 text-center">
                    {isToday && record.status === "WORK_FROM_HOME" && !record.dailyUpdate && (
                      <button
                        onClick={() => setShowWfhTaskModal(true)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 transition cursor-pointer"
                      >
                        <ClipboardCheck size={12} />
                        Submit task
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {showWfhTaskModal && (
        <WfhTaskModal
          isPending={submittingTask}
          onClose={() => setShowWfhTaskModal(false)}
          onSubmit={submitWfhTask}
        />
      )}
    </div>
  );
};

export default MyRecord;
