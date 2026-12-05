import { useState } from "react";
import {
  FileText,
  Send,
  KeyRound,
  ChevronRight,
  RotateCcw,
  ShieldCheck,
  Eye,
} from "lucide-react";
import { useEmpActiveList } from "@/hooks/useEmployees";
import {
  useInitiateLetter,
  useVerifyAndSendLetter,
  usePreviewLetter,
} from "@/hooks/useHrLetters";

type LetterType = "EXPERIENCE" | "NOC";
type Gender = "MALE" | "FEMALE";
type Step = "initiate" | "verify";

const inputCls =
  "w-full px-3 py-2.5 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";
const labelCls =
  "block text-[10px] font-semibold uppercase tracking-wide text-slate-500 mb-1.5";

const GenerateTab = () => {
  const [step, setStep] = useState<Step>("initiate");
  const [otpId, setOtpId] = useState<number | null>(null);
  const [otp, setOtp] = useState("");

  const [form, setForm] = useState({
    employeeId: "",
    letterType: "EXPERIENCE" as LetterType,
    gender: "MALE" as Gender,
    issueDate: new Date().toISOString().slice(0, 10),
    customText: "",
  });

  const { data: empData, isLoading: empLoading } = useEmpActiveList();
  const { mutate: initiate, isPending: isInitiating } = useInitiateLetter();
  const { mutate: verifySend, isPending: isVerifying } = useVerifyAndSendLetter();
  const { mutate: preview, isPending: isPreviewing } = usePreviewLetter();

  const handlePreview = () => {
    if (!form.employeeId) return;
    const payload: any = {
      employeeId: Number(form.employeeId),
      letterType: form.letterType,
      gender: form.gender,
    };
    if (form.issueDate) payload.issueDate = form.issueDate;
    if (form.customText.trim()) payload.customText = form.customText.trim();
    preview(payload);
  };

  const handleInitiate = () => {
    if (!form.employeeId) return;
    const payload: any = {
      employeeId: Number(form.employeeId),
      letterType: form.letterType,
      gender: form.gender,
      issueDate: form.issueDate,
    };
    if (form.customText.trim()) payload.customText = form.customText.trim();

    initiate(payload, {
      onSuccess: (res: any) => {
        setOtpId(res.otpId);
        setStep("verify");
      },
    });
  };

  const handleVerify = () => {
    if (!otpId || otp.length !== 6) return;
    verifySend(
      { otpId, otp },
      {
        onSuccess: () => {
          setStep("initiate");
          setOtp("");
          setOtpId(null);
          setForm((prev) => ({ ...prev, employeeId: "", customText: "" }));
        },
      },
    );
  };

  const reset = () => {
    setStep("initiate");
    setOtp("");
    setOtpId(null);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden ">
      <div className="p-5 border-b border-slate-100 bg-slate-50/50">
        <div className="flex items-center gap-2 mb-1">
          <FileText size={18} className="text-blue-600" />
          <h3 className="font-bold text-slate-800">Generate HR Letter</h3>
        </div>
        <p className="text-[10px] font-semibold uppercase text-slate-400 tracking-widest">
          Experience Certificate · NOC · Custom
        </p>

        <div className="flex items-center gap-2 mt-4">
          {(["initiate", "verify"] as Step[]).map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-semibold border transition-all ${
                  step === s
                    ? "bg-blue-600 text-white border-blue-600"
                    : i < (step === "verify" ? 1 : 0)
                      ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                      : "bg-slate-100 text-slate-400 border-slate-200"
                }`}
              >
                {i + 1}
              </div>
              <span
                className={`text-[10px] font-semibold uppercase tracking-wide ${step === s ? "text-blue-600" : "text-slate-400"}`}
              >
                {s === "initiate" ? "Letter Details" : "Verify OTP"}
              </span>
              {i < 1 && <ChevronRight size={12} className="text-slate-300" />}
            </div>
          ))}
        </div>
      </div>

      <div className="p-5 space-y-4">
        {step === "initiate" ? (
          <>
            <div>
              <label className={labelCls}>Employee *</label>
              {empLoading ? (
                <div className="h-10 bg-slate-50 animate-pulse rounded-lg" />
              ) : (
                <select
                  value={form.employeeId}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, employeeId: e.target.value }))
                  }
                  className={inputCls}
                >
                  <option value="">Select employee…</option>
                  {(empData?.data || empData || []).map((emp: any) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.user?.fullName || emp.name} — {emp.employeeCode}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Letter Type *</label>
                <select
                  value={form.letterType}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      letterType: e.target.value as LetterType,
                    }))
                  }
                  className={inputCls}
                >
                  <option value="EXPERIENCE">Experience Letter</option>
                  <option value="NOC">NOC Letter</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>Gender *</label>
                <select
                  value={form.gender}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      gender: e.target.value as Gender,
                    }))
                  }
                  className={inputCls}
                >
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                </select>
              </div>
            </div>

            <div>
              <label className={labelCls}>Issue Date *</label>
              <input
                type="date"
                value={form.issueDate}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, issueDate: e.target.value }))
                }
                className={inputCls}
              />
            </div>

            <div>
              <label className={labelCls}>Custom Letter Body (optional)</label>
              <textarea
                value={form.customText}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, customText: e.target.value }))
                }
                placeholder="Leave blank to use the default template. If filled, this text overwrites the standard letter body."
                rows={4}
                className={`${inputCls} resize-none text-xs leading-relaxed`}
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={handlePreview}
                disabled={!form.employeeId || isPreviewing}
                title="Preview PDF without OTP or email"
                className="flex items-center gap-1.5 px-4 py-3 border border-slate-300 rounded-lg text-[11px] font-semibold uppercase tracking-wide text-slate-600 hover:bg-slate-50 hover:border-slate-300 disabled:opacity-50 transition-all cursor-pointer"
              >
                <Eye size={14} />
                {isPreviewing ? "Loading…" : "Preview"}
              </button>

              <button
                onClick={handleInitiate}
                disabled={!form.employeeId || isInitiating}
                className="flex-1 py-3 bg-blue-600 text-white rounded-lg text-[11px] font-semibold uppercase tracking-wide shadow-md hover:bg-blue-700 disabled:opacity-50 transition-all active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2"
              >
                <Send size={14} />
                {isInitiating ? "Sending OTP…" : "Send OTP & Proceed"}
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 text-sm font-medium text-blue-700">
              An OTP has been sent to the configured email address. Please check
              your inbox (and spam folder) and enter it below.
            </div>

            <div>
              <label className={labelCls}>
                <KeyRound size={12} className="inline mr-1" />
                6-Digit OTP *
              </label>
              <input
                type="text"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                placeholder="Enter the OTP here"
                className={`${inputCls} text-center text-xl tracking-[0.5em] font-semibold`}
                autoFocus
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={reset}
                className="flex items-center gap-1.5 px-4 py-2.5 border border-slate-300 rounded-lg text-xs font-bold text-slate-600 cursor-pointer hover:bg-slate-50"
              >
                <RotateCcw size={13} />
                Back
              </button>
              <button
                onClick={handleVerify}
                disabled={otp.length !== 6 || isVerifying}
                className="flex-1 py-2.5 bg-emerald-600 text-white rounded-lg text-[11px] font-semibold uppercase tracking-wide shadow-md hover:bg-emerald-700 disabled:opacity-50 transition-all active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2"
              >
                <ShieldCheck size={14} />
                {isVerifying ? "Verifying & Sending…" : "Verify & Send PDF"}
              </button>
            </div>

            {otpId && (
              <p className="text-[10px] text-slate-400 font-mono text-center">
                OTP Session ID: {otpId}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default GenerateTab;
