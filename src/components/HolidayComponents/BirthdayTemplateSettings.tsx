import { useEffect, useState } from "react";
import { Cake, CheckCircle2, Info, Send, XCircle } from "lucide-react";
import Spinner from "@/components/ui/Spinner";
import {
  useBirthdayTemplate,
  useSendTestBirthdayWish,
  useUpdateBirthdayTemplate,
} from "@/hooks/useBirthday";

const BirthdayTemplateSettings = () => {
  const { data, isLoading } = useBirthdayTemplate();
  const { mutate, isPending: isSaving } = useUpdateBirthdayTemplate();
  const {
    mutate: sendTest,
    isPending: isSendingTest,
    data: testResult,
    error: testError,
  } = useSendTestBirthdayWish();

  const [form, setForm] = useState({ subject: "", messageBody: "" });

  useEffect(() => {
    if (data) {
      setForm({ subject: data.subject, messageBody: data.messageBody });
    }
  }, [data]);

  const handleSave = () => mutate(form);

  if (isLoading) return <Spinner />;

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex items-center gap-2.5">
        <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
          <Cake size={18} />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Birthday wish template
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Customise the email sent to employees on their birthday
          </p>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div className="flex items-start gap-2 bg-blue-50 border border-blue-100 rounded-lg p-3">
          <Info size={15} className="text-blue-500 mt-0.5 shrink-0" />
          <p className="text-xs text-blue-800 leading-relaxed">
            Use{" "}
            <code className="font-mono font-semibold">{"{{name}}"}</code> anywhere
            in the subject or message — it is replaced with the employee’s name
            (with Sir/Ma’am when known) at send time. Their profile photo is
            attached automatically, with a default happy-birthday image as a
            fallback when no photo is on file.
          </p>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">
            Subject
          </label>
          <input
            type="text"
            value={form.subject}
            onChange={(e) =>
              setForm((p) => ({ ...p, subject: e.target.value }))
            }
            className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">
            Message body
          </label>
          <textarea
            value={form.messageBody}
            onChange={(e) =>
              setForm((p) => ({ ...p, messageBody: e.target.value }))
            }
            rows={14}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 font-mono leading-relaxed resize-none"
          />
          <p className="text-xs text-slate-400 mt-1.5">
            Leave a blank line between paragraphs — each becomes its own
            paragraph in the email.
          </p>
        </div>

        {(testResult || testError) && (
          <div
            className={`flex items-start gap-2 rounded-lg border p-3 ${
              testResult?.success
                ? "bg-emerald-50 border-emerald-100"
                : "bg-rose-50 border-rose-100"
            }`}
          >
            {testResult?.success ? (
              <CheckCircle2
                size={16}
                className="text-emerald-600 mt-0.5 shrink-0"
              />
            ) : (
              <XCircle size={16} className="text-rose-600 mt-0.5 shrink-0" />
            )}
            <div className="text-xs leading-relaxed">
              <p
                className={
                  testResult?.success ? "text-emerald-800" : "text-rose-800"
                }
              >
                {testResult?.message || testError?.message}
              </p>
              {testResult && (
                <p className="text-slate-500 mt-1">
                  To: <span className="font-mono">{testResult.to}</span>
                  {testResult.rejected.length > 0 && (
                    <>
                      {" "}
                      · Rejected:{" "}
                      <span className="font-mono">
                        {testResult.rejected.join(", ")}
                      </span>
                    </>
                  )}
                  {testResult.smtpResponse && (
                    <>
                      {" "}
                      · SMTP:{" "}
                      <span className="font-mono">
                        {testResult.smtpResponse}
                      </span>
                    </>
                  )}
                </p>
              )}
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row justify-end gap-3">
          <button
            type="button"
            disabled={isSendingTest}
            onClick={() => sendTest()}
            className="inline-flex items-center justify-center gap-1.5 px-4 h-10 rounded-lg text-sm font-medium border border-slate-200 text-slate-600 hover:bg-slate-50 transition disabled:opacity-50 cursor-pointer"
          >
            <Send size={14} />
            {isSendingTest ? "Sending…" : "Send test email"}
          </button>
          <button
            type="button"
            disabled={
              isSaving || !form.subject.trim() || !form.messageBody.trim()
            }
            onClick={handleSave}
            className="px-5 h-10 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition cursor-pointer"
          >
            {isSaving ? "Saving…" : "Save template"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BirthdayTemplateSettings;
