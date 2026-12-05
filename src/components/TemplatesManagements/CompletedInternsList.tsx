import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  FiMail,
  FiCheckCircle,
  FiClock,
  FiDownload,
  FiX,
  FiSettings,
  FiRefreshCw,
  FiAward,
} from "react-icons/fi";
import {
  useCompletedInternships,
  useDownloadCertificate,
  useGenerateCertificate,
  useAllTemplates,
  type GenerateOverrides,
} from "@/hooks/useTemplates";
import { useSendInternshipCertificate } from "@/hooks/useInternship";

type Intern = {
  id: number;
  user: { fullName: string; email: string };
  employeeCode: string;
  internshipCourse: string;
  internshipStartDate: string;
  internshipEndDate: string;
  certificateGenerated: boolean;
  certificateGeneratedAt?: string;
};

type GenerateModalProps = {
  intern: Intern;
  onClose: () => void;
};

const GenerateModal = ({ intern, onClose }: GenerateModalProps) => {
  const { data: templates } = useAllTemplates();
  const { mutate: generate, isPending } = useGenerateCertificate();
  const sigRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    templateId: "",
    date: "",
    place: "",
    signatoryName: "",
    signatoryDesignation: "",
  });
  const [sigFile, setSigFile] = useState<File | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = () => {
    const overrides: GenerateOverrides = {};
    if (form.templateId) overrides.templateId = Number(form.templateId);
    if (form.date) overrides.date = form.date;
    if (form.place) overrides.place = form.place;
    if (form.signatoryName) overrides.signatoryName = form.signatoryName;
    if (form.signatoryDesignation)
      overrides.signatoryDesignation = form.signatoryDesignation;
    if (sigFile) overrides.signatureImage = sigFile;

    generate(
      { employeeId: intern.id, overrides },
      { onSuccess: onClose },
    );
  };

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white w-full max-w-lg rounded-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <div>
            <p className="text-[10px] font-semibold text-blue-600 uppercase tracking-widest">
              {intern.certificateGenerated ? "Regenerate Certificate" : "Generate Certificate"}
            </p>
            <p className="text-sm font-bold text-slate-800 mt-0.5">
              {intern.user.fullName}
            </p>
            <p className="text-[10px] text-slate-400 uppercase tracking-tight font-bold">
              {intern.internshipCourse} · {intern.employeeCode}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-8 w-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-400 transition-colors cursor-pointer shrink-0"
          >
            <FiX size={16} />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            All fields optional — leave blank to use template defaults
          </p>

          <div className="space-y-1">
            <label className="text-[10px] font-medium text-slate-500 uppercase tracking-tight">
              Template Override
            </label>
            <select
              name="templateId"
              value={form.templateId}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
            >
              <option value="">Use auto-matched template</option>
              {templates?.map((t: any) => (
                <option key={t.id} value={t.id}>
                  #{t.id} — {t.name} ({t.course})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-medium text-slate-500 uppercase tracking-tight">
                Certificate Date
              </label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-medium text-slate-500 uppercase tracking-tight">
                Place
              </label>
              <input
                type="text"
                name="place"
                value={form.place}
                onChange={handleChange}
                placeholder="e.g. Noida"
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-medium text-slate-500 uppercase tracking-tight">
                Signatory Name
              </label>
              <input
                type="text"
                name="signatoryName"
                value={form.signatoryName}
                onChange={handleChange}
                placeholder="e.g. Gunjan Srivastava"
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-medium text-slate-500 uppercase tracking-tight">
                Designation
              </label>
              <input
                type="text"
                name="signatoryDesignation"
                value={form.signatoryDesignation}
                onChange={handleChange}
                placeholder="e.g. Director"
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-medium text-slate-500 uppercase tracking-tight">
              Signature Image Override
            </label>
            <input
              ref={sigRef}
              type="file"
              accept="image/png,image/jpeg"
              className="hidden"
              onChange={(e) => setSigFile(e.target.files?.[0] ?? null)}
            />
            <div
              onClick={() => sigRef.current?.click()}
              className="border border-dashed border-slate-300 rounded-lg px-4 py-3 text-[11px] text-slate-400 cursor-pointer hover:border-blue-400 hover:bg-blue-50/20 transition-all"
            >
              {sigFile ? (
                <span className="font-bold text-slate-600">{sigFile.name}</span>
              ) : (
                "Click to upload signature (PNG / JPG)"
              )}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-[10px] font-semibold uppercase tracking-wide text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isPending}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg text-[10px] font-semibold uppercase tracking-wide hover:bg-blue-700 disabled:opacity-50 transition-all active:scale-[0.99] cursor-pointer flex items-center gap-2"
          >
            <FiAward size={12} />
            {isPending ? "Generating…" : intern.certificateGenerated ? "Regenerate" : "Generate"}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
};

const CompletedInternsList = () => {
  const { data: interns, isLoading } = useCompletedInternships();
  const { mutate: sendCert, isPending: isSending } = useSendInternshipCertificate();
  const { mutate: downloadCert, isPending: isDownloading } = useDownloadCertificate();

  const [generateTarget, setGenerateTarget] = useState<Intern | null>(null);

  if (isLoading)
    return (
      <div className="p-10 text-center font-semibold uppercase text-[10px] text-slate-400 animate-pulse">
        Syncing completion records...
      </div>
    );

  if (!interns?.length)
    return (
      <div className="bg-white border border-slate-300 rounded-lg p-16 flex flex-col items-center justify-center gap-3 text-center">
        <FiAward className="text-slate-200" size={48} />
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
          No completed internships found
        </p>
      </div>
    );

  return (
    <>
      <div className="hidden lg:block bg-white border border-slate-300 rounded-lg overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 text-[10px] font-medium text-slate-500 uppercase tracking-widest">
                  Intern Details
                </th>
                <th className="px-6 py-3 text-[10px] font-medium text-slate-500 uppercase tracking-widest">
                  Timeline
                </th>
                <th className="px-6 py-3 text-[10px] font-medium text-slate-500 uppercase tracking-widest">
                  Certificate
                </th>
                <th className="px-6 py-3 text-[10px] font-medium text-slate-500 uppercase tracking-widest text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {interns.map((intern: Intern) => (
                <tr
                  key={intern.id}
                  className="hover:bg-slate-50/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-800 text-sm uppercase truncate max-w-50" title={intern.user?.fullName}>
                      {intern.user?.fullName}
                    </div>
                    <div className="text-[10px] text-blue-600 font-semibold uppercase tracking-wideer truncate max-w-50">
                      {intern.internshipCourse} · {intern.employeeCode}
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="text-xs font-bold text-slate-600 whitespace-nowrap">
                      {intern.internshipStartDate}
                      <span className="text-slate-300 mx-1">→</span>
                      {intern.internshipEndDate}
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    {intern.certificateGenerated ? (
                      <div className="flex flex-col gap-0.5">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-lg text-[9px] font-semibold uppercase tracking-wide w-fit">
                          <FiCheckCircle size={9} /> PDF Ready
                        </span>
                        {intern.certificateGeneratedAt && (
                          <span className="text-[9px] text-slate-400 font-medium">
                            {new Date(intern.certificateGeneratedAt).toLocaleDateString(
                              "en-IN",
                              { day: "2-digit", month: "short", year: "numeric" },
                            )}
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-50 text-amber-600 border border-amber-100 rounded-lg text-[9px] font-semibold uppercase tracking-wide">
                        <FiClock size={9} /> Pending
                      </span>
                    )}
                  </td>

                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 items-center">
                      <button
                        type="button"
                        onClick={() => setGenerateTarget(intern)}
                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all cursor-pointer"
                        title={
                          intern.certificateGenerated
                            ? "Regenerate Certificate"
                            : "Generate Certificate"
                        }
                      >
                        {intern.certificateGenerated ? (
                          <FiRefreshCw size={15} />
                        ) : (
                          <FiSettings size={15} />
                        )}
                      </button>

                      {intern.certificateGenerated && (
                        <button
                          type="button"
                          disabled={isDownloading}
                          onClick={() => downloadCert(intern.id)}
                          className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all cursor-pointer"
                          title="Download PDF"
                        >
                          <FiDownload
                            size={15}
                            className={isDownloading ? "animate-bounce" : ""}
                          />
                        </button>
                      )}

                      <button
                        type="button"
                        disabled={isSending || !intern.certificateGenerated}
                        onClick={() => sendCert(intern.id)}
                        className="px-4 py-2 bg-blue-600 text-white text-[10px] font-semibold uppercase tracking-wide rounded-lg hover:bg-blue-700 disabled:opacity-30 transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap"
                      >
                        <FiMail size={12} />
                        {isSending ? "Sending…" : "Send Email"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="lg:hidden grid grid-cols-1 gap-4">
        {interns.map((intern: Intern) => (
          <div
            key={intern.id}
            className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm"
          >
            <div className="flex justify-between items-start gap-3 mb-3">
              <div className="min-w-0">
                <p className="font-bold text-slate-800 text-sm uppercase truncate">
                  {intern.user?.fullName}
                </p>
                <p className="text-[10px] text-blue-600 font-semibold uppercase tracking-wideer truncate">
                  {intern.internshipCourse} · {intern.employeeCode}
                </p>
              </div>
              {intern.certificateGenerated ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-lg text-[9px] font-semibold uppercase tracking-wide shrink-0">
                  <FiCheckCircle size={9} /> Ready
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-50 text-amber-600 border border-amber-100 rounded-lg text-[9px] font-semibold uppercase tracking-wide shrink-0">
                  <FiClock size={9} /> Pending
                </span>
              )}
            </div>

            <div className="text-xs font-bold text-slate-600 mb-4">
              {intern.internshipStartDate}
              <span className="text-slate-300 mx-1">→</span>
              {intern.internshipEndDate}
            </div>

            <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setGenerateTarget(intern)}
                className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all cursor-pointer"
                title={
                  intern.certificateGenerated
                    ? "Regenerate Certificate"
                    : "Generate Certificate"
                }
              >
                {intern.certificateGenerated ? (
                  <FiRefreshCw size={15} />
                ) : (
                  <FiSettings size={15} />
                )}
              </button>

              {intern.certificateGenerated && (
                <button
                  type="button"
                  disabled={isDownloading}
                  onClick={() => downloadCert(intern.id)}
                  className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all cursor-pointer"
                  title="Download PDF"
                >
                  <FiDownload
                    size={15}
                    className={isDownloading ? "animate-bounce" : ""}
                  />
                </button>
              )}

              <button
                type="button"
                disabled={isSending || !intern.certificateGenerated}
                onClick={() => sendCert(intern.id)}
                className="flex-1 px-4 py-2 bg-blue-600 text-white text-[10px] font-semibold uppercase tracking-wide rounded-lg hover:bg-blue-700 disabled:opacity-30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <FiMail size={12} />
                {isSending ? "Sending…" : "Send Email"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {generateTarget && (
        <GenerateModal
          intern={generateTarget}
          onClose={() => setGenerateTarget(null)}
        />
      )}
    </>
  );
};

export default CompletedInternsList;
