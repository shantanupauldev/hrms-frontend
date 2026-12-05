import { useState } from "react";
import { createPortal } from "react-dom";
import {
  FiUser,
  FiExternalLink,
  FiTrash2,
  FiPower,
  FiFileText,
  FiX,
} from "react-icons/fi";
import {
  useAllTemplates,
  useDeleteTemplate,
  useToggleTemplateStatus,
} from "@/hooks/useTemplates";
import { SERVER_SIDR_API } from "@/config";

interface Template {
  id: number;
  name: string;
  course: string;
  htmlTemplate: string;
  backgroundImage?: string;
  signatureImage?: string;
  signatoryName: string;
  signatoryDesignation: string;
  isActive: boolean;
}

const GetAllTemplates = () => {
  const { data: templates, isLoading } = useAllTemplates();
  const { mutate: deleteTpl } = useDeleteTemplate();
  const { mutate: toggleStatus, isPending: isToggling } =
    useToggleTemplateStatus();

  const [previewTpl, setPreviewTpl] = useState<
    (Template & { processedHtml: string }) | null
  >(null);
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);

  const handlePreview = (tpl: Template) => {
    let html = tpl.htmlTemplate;

    /**
     * NOTE: For {{SIGNATURE_IMAGE}} to work, your HTML Template in the database
     * must contain an <img src="{{SIGNATURE_IMAGE}}" /> tag.
     */
    const replacements: Record<string, string> = {
      "{{LOGO_IMAGE}}": `${SERVER_SIDR_API}/logo.png`, // Verify this file exists on server
      "{{SIGNATURE_IMAGE}}": tpl.signatureImage
        ? `${SERVER_SIDR_API}/${tpl.signatureImage}`
        : "",
      "{{NAME}}": "JOHN DOE",
      "{{DURATION}}": "6 MONTHS",
      "{{CERTIFICATE_DATE}}": "May 12, 2026",
      "{{PLACE}}": "Noida, India",
      "{{SIGNATORY_NAME}}": tpl.signatoryName,
      "{{SIGNATORY_DESIGNATION}}": tpl.signatoryDesignation,
      "{{POSSESSIVE_PRONOUN}}": "his",
      "{{SUBJECT_PRONOUN}}": "He",
      "{{OBJECT_PRONOUN}}": "him",
    };

    // Global replacement using Regex
    Object.entries(replacements).forEach(([key, value]) => {
      const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      html = html.replace(new RegExp(escapedKey, "g"), value);
    });

    setPreviewTpl({ ...tpl, processedHtml: html });
  };

  const handleToggle = (id: number, currentStatus: boolean) => {
    toggleStatus({ id, action: currentStatus ? "deactivate" : "activate" });
  };

  if (isLoading) {
    return (
      <div className="p-20 text-center text-slate-400 font-bold uppercase text-[10px] tracking-widest animate-pulse">
        Accessing Secure Repository...
      </div>
    );
  }

  return (
    <div className="w-full bg-white border border-slate-300 rounded-lg shadow-sm overflow-hidden">
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-5 py-3 text-[10px] font-medium text-slate-500 uppercase tracking-widest">
                ID
              </th>
              <th className="px-5 py-3 text-[10px] font-medium text-slate-500 uppercase tracking-widest">
                Template Details
              </th>
              <th className="px-5 py-3 text-[10px] font-medium text-slate-500 uppercase tracking-widest">
                Signatory
              </th>
              <th className="px-5 py-3 text-[10px] font-medium text-slate-500 uppercase tracking-widest">
                Status
              </th>
              <th className="px-5 py-3 text-[10px] font-medium text-slate-500 uppercase tracking-widest text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {templates?.map((tpl: Template) => (
              <tr
                key={tpl.id}
                className={`hover:bg-slate-50/50 transition-colors ${!tpl.isActive ? "bg-slate-50/30 opacity-60" : ""}`}
              >
                <td className="px-5 py-4 text-xs font-bold text-slate-400">
                  #{tpl.id}
                </td>
                <td className="px-5 py-4">
                  <div className="flex flex-col max-w-50">
                    <span className="text-sm font-bold text-slate-800 truncate">
                      {tpl.name}
                    </span>
                    <span className="text-[10px] font-semibold text-blue-600 uppercase tracking-tight truncate">
                      {tpl.course}
                    </span>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-slate-100 rounded-lg shrink-0">
                      <FiUser className="text-slate-500" size={14} />
                    </div>
                    <div className="flex flex-col max-w-40">
                      <span className="text-xs font-bold text-slate-700 truncate">
                        {tpl.signatoryName}
                      </span>
                      <span className="text-[10px] text-slate-400 uppercase font-medium truncate">
                        {tpl.signatoryDesignation}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <button
                    type="button"
                    disabled={isToggling}
                    onClick={() => handleToggle(tpl.id, tpl.isActive)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[9px] font-semibold uppercase tracking-wide transition-all border ${
                      tpl.isActive
                        ? "bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100"
                        : "bg-slate-200 text-slate-600 border-slate-300 hover:bg-slate-300"
                    } disabled:opacity-50 cursor-pointer`}
                  >
                    <FiPower size={10} />
                    {tpl.isActive ? "Active" : "Inactive"}
                  </button>
                </td>
                <td className="px-5 py-4 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => handlePreview(tpl)}
                      className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all cursor-pointer"
                      title="Preview Layout"
                    >
                      <FiExternalLink size={16} />
                    </button>

                    {confirmDelete === tpl.id ? (
                      <div className="flex items-center gap-2 animate-in slide-in-from-right-2">
                        <button
                          type="button"
                          onClick={() => {
                            deleteTpl(tpl.id);
                            setConfirmDelete(null);
                          }}
                          className="bg-rose-500 text-white px-2 py-1 rounded-lg text-[9px] font-semibold uppercase tracking-wide cursor-pointer"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDelete(null)}
                          className="text-[9px] font-semibold text-slate-400 uppercase hover:underline cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(tpl.id)}
                        className="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all cursor-pointer"
                        title="Delete Template"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="lg:hidden divide-y divide-slate-100">
        {templates?.map((tpl: Template) => (
          <div
            key={tpl.id}
            className={`p-4 ${!tpl.isActive ? "bg-slate-50/30 opacity-60" : ""}`}
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-400">#{tpl.id}</p>
                <p className="text-sm font-bold text-slate-800 truncate">{tpl.name}</p>
                <p className="text-[10px] font-semibold text-blue-600 uppercase tracking-tight truncate">
                  {tpl.course}
                </p>
              </div>
              <button
                type="button"
                disabled={isToggling}
                onClick={() => handleToggle(tpl.id, tpl.isActive)}
                className={`shrink-0 flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[9px] font-semibold uppercase tracking-wide transition-all border ${
                  tpl.isActive
                    ? "bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100"
                    : "bg-slate-200 text-slate-600 border-slate-300 hover:bg-slate-300"
                } disabled:opacity-50 cursor-pointer`}
              >
                <FiPower size={10} />
                {tpl.isActive ? "Active" : "Inactive"}
              </button>
            </div>

            <div className="flex items-center gap-2 mb-3">
              <div className="p-1.5 bg-slate-100 rounded-lg shrink-0">
                <FiUser className="text-slate-500" size={14} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-700 truncate">{tpl.signatoryName}</p>
                <p className="text-[10px] text-slate-400 uppercase font-medium truncate">
                  {tpl.signatoryDesignation}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => handlePreview(tpl)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 text-slate-500 bg-slate-50 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-all cursor-pointer text-xs font-bold"
              >
                <FiExternalLink size={14} /> Preview
              </button>

              {confirmDelete === tpl.id ? (
                <div className="flex items-center gap-2 animate-in slide-in-from-right-2">
                  <button
                    type="button"
                    onClick={() => {
                      deleteTpl(tpl.id);
                      setConfirmDelete(null);
                    }}
                    className="bg-rose-500 text-white px-3 py-2 rounded-lg text-[10px] font-semibold uppercase tracking-wide cursor-pointer"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(null)}
                    className="text-[10px] font-semibold text-slate-400 uppercase hover:underline cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(tpl.id)}
                  className="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all cursor-pointer"
                  title="Delete Template"
                >
                  <FiTrash2 size={16} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {templates?.length === 0 && (
        <div className="p-20 text-center flex flex-col items-center justify-center gap-3">
          <FiFileText className="text-slate-200" size={48} />
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            No templates found
          </span>
        </div>
      )}

      {previewTpl &&
        createPortal(
          <div className="fixed inset-0 z-100 flex items-center justify-center p-4 md:p-10">
            <div
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
              onClick={() => setPreviewTpl(null)}
            />

            <div className="relative bg-white w-full max-w-6xl h-[90vh] flex flex-col rounded-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
              <div className="flex justify-between items-center gap-3 px-6 py-4 border-b border-slate-200 bg-white">
                <div className="flex flex-col min-w-0">
                  <span className="text-[10px] font-semibold text-blue-600 uppercase tracking-widest">
                    Document Preview
                  </span>
                  <span className="text-sm font-bold text-slate-800 truncate">
                    {previewTpl.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewTpl(null)}
                  className="h-9 w-9 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-500 transition-colors border border-slate-200 cursor-pointer shrink-0"
                >
                  <FiX size={20} />
                </button>
              </div>

              <div className="flex-1 bg-slate-200/50 p-4 md:p-8 overflow-auto flex justify-center items-start custom-scrollbar">
                <div
                  className="bg-white shadow-2xl origin-top"
                  style={{
                    width: "297mm",
                    height: "210mm",
                    transform: "scale(var(--zoom-level, 0.6))",
                  }}
                >
                  <iframe
                    title="Template Preview"
                    srcDoc={previewTpl.processedHtml}
                    className="w-full h-full border-none pointer-events-none"
                  />
                </div>
              </div>

              <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 text-center">
                <p className="text-[10px] font-medium text-slate-400 italic">
                  Note: Actual print quality will be high-resolution A4
                  Landscape.
                </p>
              </div>
            </div>

            {/* Dynamic CSS for scaling based on screen size */}
            <style
              dangerouslySetInnerHTML={{
                __html: `
              @media (max-width: 1024px) { :root { --zoom-level: 0.45; } }
              @media (max-width: 480px) { :root { --zoom-level: 0.25; } }
              @media (min-width: 1025px) and (max-width: 1440px) { :root { --zoom-level: 0.65; } }
              @media (min-width: 1441px) { :root { --zoom-level: 0.85; } }

              .custom-scrollbar::-webkit-scrollbar { width: 6px; }
              .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
              .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
            `,
              }}
            />
          </div>,
          document.body,
        )}
    </div>
  );
};

export default GetAllTemplates;
