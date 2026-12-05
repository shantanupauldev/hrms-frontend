import { useMemo } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { useActionLeave } from "@/hooks/useClientLeave";
import { LEAVE_TYPE_OPTIONS } from "@/constants/leaveTypes";
import {
  X,
  CheckCircle2,
  AlertCircle,
  CalendarDays,
  MessageSquare,
  GanttChartSquare,
} from "lucide-react";

const selectCls =
  "w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer";
const labelCls = "flex items-center gap-1.5 text-xs font-medium text-slate-600 mb-1.5";

type ActionForm = {
  status: "APPROVED" | "REJECTED" | "PARTIAL";
  comment: string;
  dayActions: {
    date: string;
    leaveType?: string;
    action?: string;
  }[];
};

const getDatesBetween = (start: string, end: string) => {
  const dates = [];
  const current = new Date(start);
  const last = new Date(end);
  while (current <= last) {
    dates.push(current.toISOString().split("T")[0]);
    current.setDate(current.getDate() + 1);
  }
  return dates;
};

const LeaveActionModal = ({ leave, onClose }: any) => {
  const { mutate, isPending } = useActionLeave();

  const defaultDates = useMemo(
    () =>
      getDatesBetween(leave.startDate, leave.endDate).map((date) => ({
        date,
        leaveType: leave.leaveType,
        action: "",
      })),
    [leave],
  );

  const { register, control, handleSubmit, watch } = useForm<ActionForm>({
    defaultValues: {
      status: "APPROVED",
      comment: "",
      dayActions: defaultDates,
    },
  });

  const status = watch("status");

  const { fields } = useFieldArray({
    control,
    name: "dayActions",
  });

  const onSubmit = (data: ActionForm) => {
    const cleanedDayActions = data.dayActions.map((day) => {
      const payload: any = { date: day.date };
      if (day.action === "REJECTED") {
        payload.action = "REJECTED";
      } else {
        payload.leaveType = day.leaveType;
      }
      return payload;
    });

    const payload =
      data.status === "PARTIAL"
        ? { status: "PARTIAL", comment: data.comment, dayActions: cleanedDayActions }
        : { status: data.status, comment: data.comment };

    mutate({ id: leave.id, payload }, { onSuccess: () => onClose() });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4" onClick={onClose}>
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 border-b border-slate-200 bg-white p-4 flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <GanttChartSquare size={18} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Review leave request
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Approve, reject, or split the request day by day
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

        <div className="p-5">
          <div className="mb-5 flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-semibold uppercase shrink-0">
                {leave.employee?.name?.charAt(0) || "?"}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900 leading-tight">{leave.employee?.name}</p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {leave.employee?.employeeCode} · {leave.employee?.designation}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[11px] font-medium text-slate-400 mb-1">Category</p>
              <span className="px-2.5 py-0.5 bg-blue-50 text-blue-600 border border-blue-100 rounded-full text-[10px] font-semibold">
                {leave.leaveLabel}
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Decision</label>
                <select className={selectCls} {...register("status", { required: true })}>
                  <option value="APPROVED">Approve full request</option>
                  <option value="REJECTED">Reject full request</option>
                  <option value="PARTIAL">Partial / split approval</option>
                </select>
              </div>

              <div className="flex items-end pb-1">
                {status === "APPROVED" && (
                  <div className="flex items-center gap-2 text-emerald-600 text-xs font-medium">
                    <CheckCircle2 size={16} /> Ready for full approval
                  </div>
                )}
                {status === "REJECTED" && (
                  <div className="flex items-center gap-2 text-rose-600 text-xs font-medium">
                    <AlertCircle size={16} /> Marking as rejected
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className={labelCls}>
                <MessageSquare size={12} /> Comment
              </label>
              <textarea
                rows={3}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 placeholder:text-slate-400 resize-none"
                placeholder="Briefly explain the approval or rejection…"
                {...register("comment")}
              />
            </div>

            {status === "PARTIAL" && (
              <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center gap-2">
                  <CalendarDays size={16} className="text-blue-600" />
                  <h4 className="text-xs font-semibold text-slate-700">Day-by-day decision</h4>
                </div>

                <div className="space-y-2">
                  {fields.map((field, index) => (
                    <div
                      key={field.id}
                      className="grid grid-cols-1 md:grid-cols-3 gap-2 items-center bg-white border border-slate-200 p-2.5 rounded-lg"
                    >
                      <div className="text-[11px] font-mono font-medium text-slate-500 bg-slate-100 px-3 h-9 flex items-center rounded-lg border border-slate-200">
                        {watch(`dayActions.${index}.date`)}
                      </div>
                      <select
                        className="w-full h-9 px-2.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
                        {...register(`dayActions.${index}.leaveType`)}
                      >
                        {LEAVE_TYPE_OPTIONS.map((item) => (
                          <option key={item.value} value={item.value}>{item.label}</option>
                        ))}
                      </select>
                      <select
                        className="w-full h-9 px-2.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
                        {...register(`dayActions.${index}.action`)}
                      >
                        <option value="">Approve day</option>
                        <option value="REJECTED">Reject day</option>
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 h-10 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 cursor-pointer transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isPending}
                className="px-5 h-10 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition disabled:opacity-50 cursor-pointer"
              >
                {isPending ? "Processing…" : "Commit decision"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LeaveActionModal;