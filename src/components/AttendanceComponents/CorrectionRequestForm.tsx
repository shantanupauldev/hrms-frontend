import { useState } from "react";
import { Send } from "lucide-react";
import {
  useCorrectionPolicy,
  useSubmitCorrection,
} from "@/hooks/useAttendanceCorrection";
import type { CorrectionType } from "@/serverActions/attendanceCorrectionAction";

interface Props {
  employeeId: number;
}

const CorrectionRequestForm = ({ employeeId }: Props) => {
  const today = new Date().toISOString().split("T")[0];
  const { data: policy } = useCorrectionPolicy();
  const minDailyUpdateLength = policy?.minDailyUpdateLength ?? 100;

  const [form, setForm] = useState({
    date: today,
    type: "CLOCK_IN" as CorrectionType,
    requestedTime: "",
    reason: "",
    dailyUpdate: "",
  });

  const { mutate: submit, isPending } = useSubmitCorrection(() => {
    setForm({
      date: today,
      type: "CLOCK_IN",
      requestedTime: "",
      reason: "",
      dailyUpdate: "",
    });
  });

  const set =
    (key: keyof typeof form) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const dailyUpdateTooShort =
    form.type === "CLOCK_OUT" &&
    form.dailyUpdate.trim().length < minDailyUpdateLength;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (dailyUpdateTooShort) return;
    const { dailyUpdate, ...rest } = form;
    submit({
      employeeId,
      ...rest,
      ...(form.type === "CLOCK_OUT" ? { dailyUpdate } : {}),
    });
  };

  const inputCls =
    "w-full h-10 px-3 rounded-lg border border-slate-300 text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";
  const textareaCls =
    "w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 resize-none placeholder:text-slate-400";
  const labelCls = "block text-xs font-medium text-slate-600 mb-1.5";

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4">
      <h3 className="text-sm font-semibold text-slate-900 mb-4">
        Submit correction request
      </h3>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        <div>
          <label className={labelCls}>Date</label>
          <input
            type="date"
            value={form.date}
            onChange={set("date")}
            max={today}
            required
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>Correction type</label>
          <select
            value={form.type}
            onChange={set("type")}
            required
            className={`${inputCls} cursor-pointer`}
          >
            <option value="CLOCK_IN">Clock in</option>
            <option value="CLOCK_OUT">Clock out</option>
          </select>
        </div>

        <div>
          <label className={labelCls}>Requested time</label>
          <input
            type="time"
            value={form.requestedTime}
            onChange={set("requestedTime")}
            required
            className={inputCls}
          />
        </div>

        <div className="sm:col-span-2">
          <label className={labelCls}>Reason</label>
          <textarea
            value={form.reason}
            onChange={set("reason")}
            rows={3}
            required
            placeholder="Briefly explain why the correction is needed…"
            className={textareaCls}
          />
        </div>

        {form.type === "CLOCK_OUT" && (
          <div className="sm:col-span-2">
            <label className={labelCls}>Today’s task update</label>
            <textarea
              value={form.dailyUpdate}
              onChange={set("dailyUpdate")}
              rows={3}
              required
              minLength={minDailyUpdateLength}
              placeholder={`Summarize the tasks you worked on that day… (minimum ${minDailyUpdateLength} characters)`}
              className={textareaCls}
            />
            <p
              className={`text-[11px] font-medium mt-1 ${
                dailyUpdateTooShort ? "text-rose-600" : "text-emerald-600"
              }`}
            >
              {form.dailyUpdate.trim().length}/{minDailyUpdateLength} characters
              minimum
            </p>
          </div>
        )}

        <div className="sm:col-span-2 flex justify-end">
          <button
            type="submit"
            disabled={isPending || dailyUpdateTooShort}
            className="w-full sm:w-auto h-10 px-5 inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition disabled:opacity-50 cursor-pointer"
          >
            {isPending ? (
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Send size={14} />
            )}
            Submit request
          </button>
        </div>
      </form>
    </div>
  );
};

export default CorrectionRequestForm;
