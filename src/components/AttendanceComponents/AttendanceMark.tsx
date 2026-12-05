import { useState } from "react";
import {
  useClockIn,
  useClockOut,
  useSubmitWfhTask,
  useTodayAttendance,
} from "@/hooks/useAttendance";
import { useSelfEmpDetails } from "@/hooks/useEmp";
import { getCurrentLocation } from "@/Utility/getCurrentLocation";
import { formatTo12Hour } from "@/Utility/formatTime";
import Spinner from "../ui/Spinner";
import { getDailyThought } from "@/Utility/getDailyThought";
import {
  MapPin,
  Clock,
  Quote,
  Play,
  Square,
  Timer,
  ClipboardCheck,
} from "lucide-react";
import ClockOutModal from "./ClockOutModal";
import WfhTaskModal from "./WfhTaskModal";

const AttendanceMark = () => {
  const { data: emp, isLoading: empLoading } = useSelfEmpDetails();
  const employeeId = emp?.employee?.id;
  const dailyThought = getDailyThought();

  const { data: todayAttendance, isLoading: todayLoading } =
    useTodayAttendance(employeeId);
  const { mutate: clockIn, isPending: clockingIn } = useClockIn();
  const { mutate: clockOut, isPending: clockingOut } = useClockOut();
  const { mutate: submitTask, isPending: submittingTask } = useSubmitWfhTask();
  const [showClockOutModal, setShowClockOutModal] = useState(false);
  const [showWfhTaskModal, setShowWfhTaskModal] = useState(false);

  if (empLoading || todayLoading) return <Spinner />;

  const hasClockedIn = !!todayAttendance?.clockInTime;
  const isWfh = todayAttendance?.status === "WORK_FROM_HOME" && !todayAttendance?.dailyUpdate;
  const lastClockOut = todayAttendance?.clockOutTimes?.length
    ? todayAttendance.clockOutTimes[todayAttendance.clockOutTimes.length - 1]
    : null;

  const formatHours = (hours?: number) =>
    typeof hours === "number" ? `${hours.toFixed(2)} hrs` : "0.00 hrs";

  const safeTime = (time?: string | null) =>
    time ? formatTo12Hour(time) : "—";

  const handleClockIn = async () => {
    if (!employeeId || hasClockedIn) return;
    const geo = await getCurrentLocation();
    clockIn({
      employeeId,
      location: geo.location,
      latitude: geo.latitude ?? undefined,
      longitude: geo.longitude ?? undefined,
    });
  };

  const handleClockOut = () => {
    if (!employeeId || !hasClockedIn) return;
    setShowClockOutModal(true);
  };

  const submitClockOut = async (dailyUpdate: string) => {
    if (!employeeId) return;
    const geo = await getCurrentLocation();
    clockOut(
      {
        employeeId,
        latitude: geo.latitude ?? undefined,
        longitude: geo.longitude ?? undefined,
        dailyUpdate,
      },
      { onSuccess: () => setShowClockOutModal(false) },
    );
  };

  const submitWfhTask = (dailyUpdate: string) => {
    if (!employeeId) return;
    submitTask(
      { employeeId, dailyUpdate },
      { onSuccess: () => setShowWfhTaskModal(false) },
    );
  };

  return (
    <div className="space-y-4">
      {isWfh && (
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-center justify-between gap-4 flex-wrap">
          <p className="text-sm font-medium text-blue-700">
            You’re marked Work From Home today. Submit your task to mark
            attendance as Present.
          </p>
          <button
            onClick={() => setShowWfhTaskModal(true)}
            className="inline-flex items-center gap-2 px-4 h-10 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition cursor-pointer"
          >
            <ClipboardCheck size={16} />
            Submit today’s task
          </button>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-xl p-5 relative overflow-hidden">
        <Quote
          className="absolute -top-1 -left-1 text-slate-100"
          size={64}
        />
        <div className="relative">
          <p className="text-base md:text-lg text-slate-700 leading-relaxed italic">
            “{dailyThought.text}”
          </p>
          <p className="mt-3 text-sm font-medium text-slate-400 text-right">
            — {dailyThought.author}
          </p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-5">
          <span
            className={`h-2 w-2 rounded-full ${
              hasClockedIn ? "bg-emerald-500 animate-pulse" : "bg-slate-300"
            }`}
          />
          <h3 className="text-sm font-semibold text-slate-700">
            {hasClockedIn ? "Session active" : "Shift not started"}
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            onClick={handleClockIn}
            disabled={hasClockedIn || clockingIn}
            className={`flex items-center justify-center gap-2 h-12 rounded-lg text-sm font-semibold transition ${
              hasClockedIn
                ? "bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200"
                : "bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
            }`}
          >
            {clockingIn ? (
              <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
            ) : (
              <>
                <Play
                  size={16}
                  fill={!hasClockedIn ? "currentColor" : "none"}
                />
                {hasClockedIn
                  ? `In: ${safeTime(todayAttendance?.clockInTime)}`
                  : "Clock in"}
              </>
            )}
          </button>

          <button
            onClick={handleClockOut}
            disabled={!hasClockedIn || clockingOut}
            className={`flex items-center justify-center gap-2 h-12 rounded-lg text-sm font-semibold transition ${
              !hasClockedIn
                ? "bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200"
                : "bg-rose-600 hover:bg-rose-700 text-white cursor-pointer"
            }`}
          >
            {clockingOut ? (
              <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
            ) : (
              <>
                <Square
                  size={14}
                  fill={hasClockedIn ? "currentColor" : "none"}
                />
                {lastClockOut ? `Out: ${safeTime(lastClockOut)}` : "Clock out"}
              </>
            )}
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-6 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
          <div className="flex items-center gap-1.5">
            <Clock size={15} className="text-blue-500" />
            <span>Today: {todayAttendance?.date || "—"}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Timer size={15} className="text-indigo-500" />
            <span>Logged: {formatHours(todayAttendance?.totalWorkingHours)}</span>
          </div>
        </div>
      </div>

      <div className="md:hidden">
        {todayAttendance && (
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-medium text-slate-400">
                Today’s record
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${
                  hasClockedIn
                    ? "bg-emerald-50 text-emerald-600 border-emerald-100"
                    : "bg-slate-100 text-slate-500 border-slate-200"
                }`}
              >
                {todayAttendance.workStatus || "—"}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[11px] text-slate-400 font-medium">Day type</p>
                <p className="text-sm font-medium text-slate-700">
                  {todayAttendance.dayType || "Regular"}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-slate-400 font-medium">
                  Location
                </p>
                <div className="flex items-center justify-end gap-1 text-sm font-medium text-slate-700">
                  <MapPin size={12} />
                  <span
                    className="truncate max-w-[7rem]"
                    title={todayAttendance.location || "Not found"}
                  >
                    {todayAttendance.location || "Not found"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="hidden md:block bg-white border border-slate-200 rounded-xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Date
              </th>
              <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Check in
              </th>
              <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Check out
              </th>
              <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Duration
              </th>
              <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {todayAttendance ? (
              <tr>
                <td className="px-6 py-3 text-sm font-medium text-slate-700">
                  {todayAttendance.date}
                </td>
                <td className="px-6 py-3 text-sm text-blue-600">
                  {safeTime(todayAttendance.clockInTime)}
                </td>
                <td className="px-6 py-3 text-sm text-indigo-600">
                  {lastClockOut ? safeTime(lastClockOut) : "—"}
                </td>
                <td className="px-6 py-3 text-sm font-mono text-slate-600">
                  {todayAttendance.formattedWorkingHours}
                </td>
                <td className="px-6 py-3">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-600 border border-amber-100">
                    {todayAttendance.workStatus}
                  </span>
                </td>
              </tr>
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="py-12 text-center text-sm font-medium text-slate-500"
                >
                  No record for today yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showClockOutModal && (
        <ClockOutModal
          isPending={clockingOut}
          onClose={() => setShowClockOutModal(false)}
          onSubmit={submitClockOut}
        />
      )}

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

export default AttendanceMark;
