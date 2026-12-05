import { useTeamAttendance, useTeamMonthlyDetail } from "@/hooks/useAttendance";
import { useSelfEmpDetails } from "@/hooks/useEmp";
import Spinner from "../ui/Spinner";
import { useState } from "react";
import { formatTo12Hour } from "@/Utility/formatTime";
import {
  Users,
  LayoutList,
  CalendarDays,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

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

const DAY_TYPE_OVERRIDES = ["HOLIDAY", "WEEK_OFF", "LEAVE"];
const PRESENCE_STATUSES = ["PRESENT", "HALF_DAY"];

// A holiday/week-off/leave day the employee still clocked in on should show
// both — the day's nature and that they were actually present — instead of
// only the day type, which otherwise hides real attendance.
const getDisplayStatuses = (day: any): string[] => {
  if (
    DAY_TYPE_OVERRIDES.includes(day.status) &&
    PRESENCE_STATUSES.includes(day.workStatus)
  ) {
    return [day.status, day.workStatus];
  }
  return [day.status];
};

const MonthYearFilter = ({
  month,
  year,
  setMonth,
  setYear,
  rightSlot,
}: {
  month: number;
  year: number;
  setMonth: (v: number) => void;
  setYear: (v: number) => void;
  rightSlot?: React.ReactNode;
}) => (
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
    {rightSlot && <span className="ml-auto">{rightSlot}</span>}
  </div>
);

const DailyView = ({ managerId }: { managerId: number }) => {
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(currentYear);
  const [expanded, setExpanded] = useState<number | null>(null);

  const { data, isLoading } = useTeamMonthlyDetail(managerId, month, year);
  const team: any[] = data?.team ?? [];

  const toggle = (id: number) =>
    setExpanded((prev) => (prev === id ? null : id));

  return (
    <>
      <MonthYearFilter
        month={month}
        year={year}
        setMonth={(v) => {
          setMonth(v);
          setExpanded(null);
        }}
        setYear={(v) => {
          setYear(v);
          setExpanded(null);
        }}
        rightSlot={
          <span className="text-xs font-medium text-slate-400">
            {team.length} member{team.length !== 1 ? "s" : ""}
          </span>
        }
      />

      {isLoading ? (
        <Spinner />
      ) : team.length === 0 ? (
        <div className="py-16 text-center text-sm font-medium text-slate-500">
          No team members under your reporting line
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {team.map((member: any) => (
            <div key={member.employeeId}>
              <button
                type="button"
                onClick={() => toggle(member.employeeId)}
                className="w-full flex items-center gap-4 px-6 py-3 hover:bg-slate-50/80 transition-colors text-left cursor-pointer"
              >
                <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-semibold uppercase shrink-0">
                  {member.employeeName?.charAt(0) || "?"}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-slate-800 text-sm">
                    {member.employeeName}
                  </div>
                  <div className="text-xs text-slate-400">
                    {member.designation || member.email}
                  </div>
                </div>
                <div className="text-xs font-medium text-slate-500 shrink-0">
                  Total:{" "}
                  <span className="font-mono text-slate-700">
                    {member.totalFormattedHours}
                  </span>
                </div>
                {expanded === member.employeeId ? (
                  <ChevronUp size={15} className="text-slate-400 shrink-0" />
                ) : (
                  <ChevronDown size={15} className="text-slate-400 shrink-0" />
                )}
              </button>

              {expanded === member.employeeId && (
                <div className="bg-slate-50 border-t border-slate-100">
                  <div className="hidden sm:block overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200">
                          {["Date", "Clock in", "Clock out", "Hours", "Status"].map(
                            (h) => (
                              <th
                                key={h}
                                className="px-4 py-2 text-[10px] font-semibold uppercase tracking-wide text-slate-400 first:text-left text-center"
                              >
                                {h}
                              </th>
                            ),
                          )}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {member.days.map((day: any) => {
                          const isToday =
                            day.date ===
                            new Date().toLocaleDateString("en-CA");
                          return (
                            <tr
                              key={day.date}
                              className={`${
                                isToday ? "bg-blue-50/60" : "bg-white"
                              } hover:bg-slate-100/50`}
                            >
                              <td className="px-4 py-2 text-xs font-medium text-slate-700">
                                {new Date(day.date).toLocaleDateString("en-IN", {
                                  day: "2-digit",
                                  month: "short",
                                  weekday: "short",
                                })}
                                {isToday && (
                                  <span className="ml-2 text-[9px] font-semibold text-blue-600 bg-blue-100 px-1.5 py-0.5 rounded-full">
                                    TODAY
                                  </span>
                                )}
                              </td>
                              <td className="px-4 py-2 text-xs text-center text-slate-600">
                                {day.clockInTime
                                  ? formatTo12Hour(day.clockInTime)
                                  : "—"}
                              </td>
                              <td className="px-4 py-2 text-xs text-center text-slate-600">
                                {day.clockOutTime
                                  ? formatTo12Hour(day.clockOutTime)
                                  : "—"}
                              </td>
                              <td className="px-4 py-2 text-xs text-center font-mono text-slate-700">
                                {day.clockInTime
                                  ? day.formattedWorkingHours
                                  : "—"}
                              </td>
                              <td className="px-4 py-2 text-center">
                                <div className="flex items-center justify-center gap-1 flex-wrap">
                                  {getDisplayStatuses(day).map((s) => (
                                    <span
                                      key={s}
                                      className={`px-2 py-0.5 text-[9px] font-semibold rounded-full border inline-block ${
                                        statusClassMap[s] ||
                                        "bg-slate-100 text-slate-600 border-slate-200"
                                      }`}
                                    >
                                      {s?.replace(/_/g, " ")}
                                    </span>
                                  ))}
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  <div className="sm:hidden divide-y divide-slate-100">
                    {member.days.map((day: any) => {
                      const isToday =
                        day.date === new Date().toLocaleDateString("en-CA");
                      return (
                        <div
                          key={day.date}
                          className={`px-4 py-2.5 ${
                            isToday ? "bg-blue-50/60" : "bg-white"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-xs font-medium text-slate-700">
                              {new Date(day.date).toLocaleDateString("en-IN", {
                                day: "2-digit",
                                month: "short",
                                weekday: "short",
                              })}
                              {isToday && (
                                <span className="ml-2 text-[9px] font-semibold text-blue-600 bg-blue-100 px-1.5 py-0.5 rounded-full">
                                  TODAY
                                </span>
                              )}
                            </span>
                            <div className="flex items-center gap-1 flex-wrap justify-end">
                              {getDisplayStatuses(day).map((s) => (
                                <span
                                  key={s}
                                  className={`px-2 py-0.5 text-[9px] font-semibold rounded-full border ${
                                    statusClassMap[s] ||
                                    "bg-slate-100 text-slate-600 border-slate-200"
                                  }`}
                                >
                                  {s?.replace(/_/g, " ")}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="flex items-center gap-4 text-[11px] text-slate-500">
                            <span>
                              In:{" "}
                              <span className="font-medium text-slate-600">
                                {day.clockInTime
                                  ? formatTo12Hour(day.clockInTime)
                                  : "—"}
                              </span>
                            </span>
                            <span>
                              Out:{" "}
                              <span className="font-medium text-slate-600">
                                {day.clockOutTime
                                  ? formatTo12Hour(day.clockOutTime)
                                  : "—"}
                              </span>
                            </span>
                            <span>
                              Hrs:{" "}
                              <span className="font-mono font-medium text-slate-700">
                                {day.clockInTime
                                  ? day.formattedWorkingHours
                                  : "—"}
                              </span>
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
};

const Badge = ({ val, color }: { val: number; color: string }) => (
  <span
    className={`inline-block px-2.5 py-0.5 text-sm font-semibold rounded-full border min-w-8 ${color}`}
  >
    {val}
  </span>
);

const Stat = ({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) => (
  <div className={`rounded-lg p-2 text-center ${color}`}>
    <div className="text-base font-bold leading-tight">{value}</div>
    <div className="text-[10px] font-medium opacity-80">{label}</div>
  </div>
);

const MonthlySummary = ({ managerId }: { managerId: number }) => {
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(currentYear);
  const { data, isLoading } = useTeamAttendance(managerId, month, year);
  const team: any[] = data?.team ?? [];

  return (
    <>
      <MonthYearFilter
        month={month}
        year={year}
        setMonth={setMonth}
        setYear={setYear}
        rightSlot={
          <span className="text-xs font-medium text-slate-400">
            {team.length} member{team.length !== 1 ? "s" : ""}
          </span>
        }
      />

      {isLoading ? (
        <Spinner />
      ) : team.length === 0 ? (
        <div className="py-16 text-center text-sm font-medium text-slate-500">
          No team members under your reporting line
        </div>
      ) : (
        <>
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  {[
                    "Employee",
                    "Designation",
                    "Present",
                    "Absent",
                    "Half day",
                    "Leave",
                    "WFH",
                    "Working days",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-center first:text-left"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {team.map((m: any) => (
                  <tr
                    key={m.employeeId}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="px-6 py-3">
                      <div className="font-semibold text-slate-800 text-sm">
                        {m.employeeName}
                      </div>
                      <div className="text-xs text-slate-400">{m.email}</div>
                    </td>
                    <td className="px-6 py-3 text-sm text-slate-500 text-center">
                      {m.designation || "—"}
                    </td>
                    <td className="px-6 py-3 text-center">
                      <Badge
                        val={m.present}
                        color="bg-emerald-50 text-emerald-600 border-emerald-100"
                      />
                    </td>
                    <td className="px-6 py-3 text-center">
                      <Badge
                        val={m.absent}
                        color="bg-rose-50 text-rose-600 border-rose-100"
                      />
                    </td>
                    <td className="px-6 py-3 text-center">
                      <Badge
                        val={m.halfDay}
                        color="bg-amber-50 text-amber-600 border-amber-100"
                      />
                    </td>
                    <td className="px-6 py-3 text-center">
                      <Badge
                        val={m.leave}
                        color="bg-amber-50 text-amber-600 border-amber-100"
                      />
                    </td>
                    <td className="px-6 py-3 text-center">
                      <Badge
                        val={m.wfh}
                        color="bg-sky-50 text-sky-600 border-sky-100"
                      />
                    </td>
                    <td className="px-6 py-3 text-center text-sm font-semibold text-slate-600">
                      {m.workingDays}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="block md:hidden space-y-3 p-4">
            {team.map((m: any) => (
              <div
                key={m.employeeId}
                className="bg-white border border-slate-200 rounded-xl p-4"
              >
                <div className="mb-3">
                  <div className="font-semibold text-slate-900 text-sm">
                    {m.employeeName}
                  </div>
                  <div className="text-xs text-slate-400">
                    {m.designation || m.email}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <Stat
                    label="Present"
                    value={m.present}
                    color="bg-emerald-50 text-emerald-700"
                  />
                  <Stat
                    label="Absent"
                    value={m.absent}
                    color="bg-rose-50 text-rose-700"
                  />
                  <Stat
                    label="Half day"
                    value={m.halfDay}
                    color="bg-amber-50 text-amber-700"
                  />
                  <Stat
                    label="Leave"
                    value={m.leave}
                    color="bg-amber-50 text-amber-700"
                  />
                  <Stat
                    label="WFH"
                    value={m.wfh}
                    color="bg-sky-50 text-sky-700"
                  />
                  <Stat
                    label="Working"
                    value={m.workingDays}
                    color="bg-slate-50 text-slate-600"
                  />
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
};

type ViewMode = "daily" | "monthly";

const TeamAttendance = () => {
  const { data: emp, isLoading: empLoading } = useSelfEmpDetails();
  const managerId = emp?.employee?.id;
  const [viewMode, setViewMode] = useState<ViewMode>("daily");

  if (empLoading) return <Spinner />;

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="flex flex-wrap items-center gap-3 p-4 border-b border-slate-100">
        <Users size={16} className="text-slate-400" />
        <span className="text-sm font-semibold text-slate-700">My team</span>
        <div className="ml-auto flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg">
          <button
            onClick={() => setViewMode("daily")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs transition-colors cursor-pointer ${
              viewMode === "daily"
                ? "bg-blue-600 text-white font-semibold"
                : "text-slate-600 font-medium hover:bg-white"
            }`}
          >
            <CalendarDays size={13} /> Daily
          </button>
          <button
            onClick={() => setViewMode("monthly")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs transition-colors cursor-pointer ${
              viewMode === "monthly"
                ? "bg-blue-600 text-white font-semibold"
                : "text-slate-600 font-medium hover:bg-white"
            }`}
          >
            <LayoutList size={13} /> Monthly summary
          </button>
        </div>
      </div>

      {managerId && viewMode === "daily" && <DailyView managerId={managerId} />}
      {managerId && viewMode === "monthly" && (
        <MonthlySummary managerId={managerId} />
      )}
    </div>
  );
};

export default TeamAttendance;
