import { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  CalendarRange,
  Save,
  Clock3,
  CheckCircle2,
  Hourglass,
  X,
  PieChart,
} from "lucide-react";

import { useUpdateLeave } from "@/hooks/useClientLeave";
import { useLeaveBalanceSummary } from "@/hooks/useLeave";
import Spinner from "../ui/Spinner";

type LeaveBalanceForm = {
  totalLeave: number;
  optionalLeaveLimit: number;
};

const UpdateLeaveModal = ({ emp, onClose }: any) => {
  const { mutate, isPending } = useUpdateLeave();

  const { data: leaveSummary, isLoading: summaryLoading } =
    useLeaveBalanceSummary(emp.id);

  const summary = leaveSummary?.summary;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeaveBalanceForm>({
    defaultValues: { totalLeave: 0, optionalLeaveLimit: 2 },
  });

  useEffect(() => {
    if (summary) {
      reset({
        totalLeave: summary.totalAssignedLeave ?? 0,
        optionalLeaveLimit: summary.optionalLeaveLimit ?? 2,
      });
    }
  }, [summary, reset]);

  const onSubmit = (data: LeaveBalanceForm) => {
    const payload: Partial<LeaveBalanceForm> = {};
    if (data.totalLeave !== (summary?.totalAssignedLeave ?? 0)) {
      payload.totalLeave = data.totalLeave;
    }
    if (data.optionalLeaveLimit !== (summary?.optionalLeaveLimit ?? 2)) {
      payload.optionalLeaveLimit = data.optionalLeaveLimit;
    }
    if (Object.keys(payload).length === 0) {
      onClose();
      return;
    }
    mutate({ id: emp.id, payload }, { onSuccess: () => onClose() });
  };

  return (
    <div className="flex flex-col max-h-[90vh]">
      <div className="border-b border-slate-200 p-4 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <CalendarRange size={18} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Update leave balance
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Review current metrics before modifying
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          aria-label="Close"
          className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition cursor-pointer"
        >
          <X size={18} />
        </button>
      </div>

      <div className="p-4 overflow-y-auto flex-1 min-h-0">
        <div className="mb-5 rounded-lg border border-slate-200 bg-slate-50 p-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-semibold uppercase shrink-0">
            {(emp.user?.fullName || emp.name)?.charAt(0) || "?"}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-900 leading-tight truncate">
              {emp.user?.fullName || emp.name}
            </p>
            <p className="text-xs text-slate-400 mt-0.5 truncate">
              {emp.employeeCode} · {emp.designation}
            </p>
          </div>
        </div>

        <div className="mb-5">
          <label className="flex items-center gap-1.5 text-xs font-medium text-slate-600 mb-3">
            <PieChart size={12} /> Current quota
          </label>

          {summaryLoading ? (
            <div className="h-28 flex items-center justify-center bg-slate-50 border border-slate-200 rounded-lg">
              <Spinner />
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
              <SummaryItem label="Assigned" value={summary?.totalAssignedLeave} color="blue" icon={<CheckCircle2 size={12} />} />
              <SummaryItem label="Remaining" value={summary?.remainingLeave} color="emerald" icon={<Clock3 size={12} />} />
              <SummaryItem label="Pending days" value={summary?.pendingLeaveDays} color="amber" icon={<Hourglass size={12} />} />
              <SummaryItem label="Used days" value={summary?.usedLeaveDays} color="rose" icon={<CalendarRange size={12} />} />
              <SummaryItem label="Unplanned" value={summary?.unplannedLeave} color="violet" icon={<CalendarRange size={12} />} />
              <SummaryItem label="Approved" value={summary?.approvedRequests} color="emerald" icon={<CheckCircle2 size={12} />} />
              <SummaryItem label="Pending req" value={summary?.pendingRequests} color="amber" icon={<Hourglass size={12} />} />
              <SummaryItem label="Rejected" value={summary?.rejectedRequests} color="rose" icon={<X size={12} />} />
              <SummaryItem label="Total req" value={summary?.totalRequests} color="slate" icon={<PieChart size={12} />} />
            </div>
          )}
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4 pt-4 border-t border-slate-100"
        >
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">
              New total assigned balance
            </label>
            <input
              type="text"
              className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 placeholder:text-slate-400"
              placeholder="Enter revised total leave days"
              {...register("totalLeave", {
                valueAsNumber: true,
                required: "Total leave is required",
              })}
            />
            {errors.totalLeave && (
              <p className="mt-1 text-[11px] font-medium text-rose-600">
                {errors.totalLeave.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">
              Optional leaves allowed per year
            </label>
            <input
              type="number"
              min={0}
              max={30}
              step={1}
              className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              {...register("optionalLeaveLimit", {
                valueAsNumber: true,
                required: "Optional leave limit is required",
                min: { value: 0, message: "Minimum is 0" },
                max: { value: 30, message: "Maximum is 30" },
                validate: (v) => Number.isInteger(v) || "Must be a whole number",
              })}
            />
            <p className="mt-1 text-[11px] text-slate-400">
              Remaining this year: {summary?.optionalLeave ?? "—"}
            </p>
            {errors.optionalLeaveLimit && (
              <p className="mt-1 text-[11px] font-medium text-rose-600">
                {errors.optionalLeaveLimit.message}
              </p>
            )}
          </div>

          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-4 h-10 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 h-10 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60 cursor-pointer transition"
            >
              <Save size={15} />
              {isPending ? "Saving…" : "Save update"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const SummaryItem = ({ label, value, color, icon }: any) => {
  const numericValue = Number(value ?? 0);
  const colorMap: Record<string, string> = {
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
    amber: "bg-amber-50 text-amber-700 border-amber-100",
    rose: "bg-rose-50 text-rose-700 border-rose-100",
    violet: "bg-violet-50 text-violet-700 border-violet-100",
    slate: "bg-slate-50 text-slate-700 border-slate-200",
  };
  return (
    <div
      className={`rounded-lg border p-3 flex flex-col justify-between min-h-[4.5rem] ${colorMap[color]}`}
    >
      <div className="flex items-center gap-1.5 opacity-70">
        {icon}
        <span className="text-[10px] font-medium uppercase tracking-wide leading-none">
          {label}
        </span>
      </div>
      <p
        className={`text-xl font-bold leading-none ${
          numericValue < 0 ? "text-rose-600" : ""
        }`}
      >
        {numericValue}
      </p>
    </div>
  );
};

export default UpdateLeaveModal;
