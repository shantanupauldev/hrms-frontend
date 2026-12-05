import { useEffect, useState } from "react";
import { ShieldCheck, IndianRupee } from "lucide-react";
import Spinner from "@/components/ui/Spinner";
import {
  useCorrectionPolicy,
  useUpdateCorrectionPolicy,
} from "@/hooks/useAttendanceCorrection";

const CorrectionPolicySettings = () => {
  const { data, isLoading } = useCorrectionPolicy();
  const { mutate, isPending: isSaving } = useUpdateCorrectionPolicy();

  const [form, setForm] = useState({
    isEnabled: true,
    weeklyLimit: 2,
    monthlyLimit: 8,
    penaltyAmount: 0,
    minDailyUpdateLength: 100,
  });

  useEffect(() => {
    if (data) {
      setForm({
        isEnabled: data.isEnabled,
        weeklyLimit: data.weeklyLimit,
        monthlyLimit: data.monthlyLimit,
        penaltyAmount: Number(data.penaltyAmount),
        minDailyUpdateLength: data.minDailyUpdateLength,
      });
    }
  }, [data]);

  const handleSave = () => mutate(form);

  if (isLoading) return <Spinner />;

  const inputCls =
    "w-full h-10 px-3 rounded-lg border border-slate-300 text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";
  const labelCls = "block text-xs font-medium text-slate-600 mb-1.5";

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex items-center gap-2.5">
        <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
          <ShieldCheck size={18} />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Correction policy
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Throttle attendance corrections and auto-deduct penalties for repeat
            requests
          </p>
        </div>
      </div>

      <div className="p-4 space-y-5">
        <button
          type="button"
          role="switch"
          aria-checked={form.isEnabled}
          onClick={() =>
            setForm((p) => ({ ...p, isEnabled: !p.isEnabled }))
          }
          className="flex items-center gap-3 cursor-pointer"
        >
          <span
            className={`relative w-10 h-5.5 rounded-full transition-colors duration-200 shrink-0 ${
              form.isEnabled ? "bg-blue-600" : "bg-slate-300"
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-4.5 h-4.5 bg-white rounded-full shadow transition-transform duration-200 ${
                form.isEnabled ? "translate-x-4.5" : "translate-x-0"
              }`}
            />
          </span>
          <span className="text-sm font-medium text-slate-700">
            Enable correction throttling &amp; penalties
          </span>
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className={labelCls}>Weekly limit</label>
            <input
              type="number"
              min={0}
              value={form.weeklyLimit}
              onChange={(e) =>
                setForm((p) => ({ ...p, weeklyLimit: Number(e.target.value) }))
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Monthly limit</label>
            <input
              type="number"
              min={0}
              value={form.monthlyLimit}
              onChange={(e) =>
                setForm((p) => ({ ...p, monthlyLimit: Number(e.target.value) }))
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Penalty amount (₹)</label>
            <div className="relative">
              <IndianRupee
                size={13}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="number"
                min={0}
                value={form.penaltyAmount}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    penaltyAmount: Number(e.target.value),
                  }))
                }
                className={`${inputCls} pl-8`}
              />
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-500 leading-relaxed">
          Once an employee exceeds either limit, this penalty amount is
          automatically added as a payroll deduction for that month.
        </p>

        <div className="pt-4 border-t border-slate-100">
          <label className={labelCls}>Minimum daily task update length</label>
          <input
            type="number"
            min={1}
            value={form.minDailyUpdateLength}
            onChange={(e) =>
              setForm((p) => ({
                ...p,
                minDailyUpdateLength: Number(e.target.value),
              }))
            }
            className={`${inputCls} sm:w-40`}
          />
          <p className="text-xs text-slate-500 mt-2 leading-relaxed">
            Minimum characters required for “What did you work on today?” —
            enforced at clock-out, WFH task submission, corrections, and edits.
          </p>
        </div>

        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            type="button"
            disabled={isSaving}
            onClick={handleSave}
            className="px-5 h-10 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition cursor-pointer"
          >
            {isSaving ? "Saving…" : "Save policy"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CorrectionPolicySettings;
