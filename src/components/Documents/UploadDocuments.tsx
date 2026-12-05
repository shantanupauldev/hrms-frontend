import React from "react";
import { useForm } from "react-hook-form";
import { useUploadDocuments } from "@/hooks/useUploadDocuments";
import { FileText, Upload, Trash2, CheckCircle, AlertCircle, Image as ImageIcon } from "lucide-react";

export const DOCUMENT_KEYS = [
  "CANCELLED_CHEQUE",
  "OFFER_LETTER",
  "FINAL_MARKSHEET",
  "SCHOOL_CERTIFICATE",
  "SALARY_SLIP",
  "RELIEVING_LETTER",
  "POLICE_VERIFICATION_CERTIFICATE",
  "PROFILE_PHOTO",
] as const;

type DocumentKeys = typeof DOCUMENT_KEYS[number];
type FormValues = Record<DocumentKeys, File | null>;

const UploadDocuments = () => {
  const { mutate, isPending } = useUploadDocuments();

  const { setValue, watch, reset } = useForm<FormValues>({
    defaultValues: {
      CANCELLED_CHEQUE: null,
      OFFER_LETTER: null,
      FINAL_MARKSHEET: null,
      SCHOOL_CERTIFICATE: null,
      SALARY_SLIP: null,
      RELIEVING_LETTER: null,
      POLICE_VERIFICATION_CERTIFICATE: null,
      PROFILE_PHOTO: null,
    },
  });

  const files = watch();

  const handleFileChange = (key: DocumentKeys, file: File | null) => {
    setValue(key, file);
  };

  const removeFile = (key: DocumentKeys) => {
    setValue(key, null);
  };

  const handleSubmit = () => {
    const formData = new FormData();
    Object.entries(files).forEach(([key, value]) => {
      if (value) formData.append(key, value);
    });

    mutate(formData, {
      onSuccess: () => reset(),
    });
  };

  const documents: { label: string; key: DocumentKeys; icon: React.ReactNode }[] = [
    { label: "Cancelled Cheque", key: "CANCELLED_CHEQUE", icon: <FileText size={16} /> },
    { label: "Offer Letter", key: "OFFER_LETTER", icon: <FileText size={16} /> },
    { label: "Final Marksheet", key: "FINAL_MARKSHEET", icon: <FileText size={16} /> },
    { label: "School Certificate", key: "SCHOOL_CERTIFICATE", icon: <FileText size={16} /> },
    { label: "Salary Slip", key: "SALARY_SLIP", icon: <FileText size={16} /> },
    { label: "Relieving Letter", key: "RELIEVING_LETTER", icon: <FileText size={16} /> },
    { label: "Police Verification", key: "POLICE_VERIFICATION_CERTIFICATE", icon: <FileText size={16} /> },
    { label: "Profile Photo", key: "PROFILE_PHOTO", icon: <ImageIcon size={16} /> },
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="p-4 border-b border-slate-100">
        <h3 className="text-sm font-semibold text-slate-900">Upload documents</h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Accepted formats: PDF, JPG, PNG · max 5 MB
        </p>
      </div>

      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              <th className="p-4 pl-6">Document Type</th>
              <th className="p-4">Select File</th>
              <th className="p-4 pr-6">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {documents.map((doc) => {
              const file = files[doc.key];
              return (
                <tr key={doc.key} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-4 pl-6">
                    <div className="flex items-center gap-3">
                      <div className="text-slate-400">{doc.icon}</div>
                      <span className="text-sm font-bold text-slate-700">{doc.label}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    {!file ? (
                      <label className="inline-flex items-center gap-2 px-4 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-bold text-slate-600 cursor-pointer hover:border-blue-500 hover:text-blue-600 transition-all">
                        <Upload size={14} /> Choose File
                        <input
                          type="file"
                          className="hidden"
                          onChange={(e) => handleFileChange(doc.key, e.target.files?.[0] || null)}
                        />
                      </label>
                    ) : (
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-medium text-blue-600 truncate max-w-37.5 bg-blue-50 px-2 py-1 rounded-lg">
                          {file.name}
                        </span>
                        <button onClick={() => removeFile(doc.key)} className="text-rose-500 hover:bg-rose-50 p-1.5 rounded-lg transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    )}
                  </td>
                  <td className="p-4 pr-6">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[10px] font-semibold rounded-full border ${
                      file ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-amber-50 text-amber-600 border-amber-100"
                    }`}>
                      {file ? <CheckCircle size={12} /> : <AlertCircle size={12} />}
                      {file ? "Ready" : "Pending"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="md:hidden p-4 space-y-4">
        {documents.map((doc) => {
          const file = files[doc.key];
          return (
            <div key={doc.key} className="border border-slate-200 rounded-xl p-4 bg-white">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                  <div className="text-slate-400">{doc.icon}</div>
                  <span className="font-bold text-slate-800 text-sm">{doc.label}</span>
                </div>
                <span className={`px-2 py-0.5 text-[9px] font-semibold rounded-full border ${
                  file ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-slate-100 text-slate-500 border-slate-200"
                }`}>
                  {file ? "Ready" : "Missing"}
                </span>
              </div>

              {!file ? (
                <label className="flex items-center justify-center gap-2 w-full py-3 bg-slate-50 border border-dashed border-slate-300 rounded-lg text-xs font-bold text-slate-500 cursor-pointer active:bg-slate-100">
                  <Upload size={16} /> Select Document
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => handleFileChange(doc.key, e.target.files?.[0] || null)}
                  />
                </label>
              ) : (
                <div className="flex items-center justify-between bg-blue-50 p-3 rounded-lg border border-blue-100">
                  <span className="text-xs font-mono font-bold text-blue-600 truncate max-w-50">{file.name}</span>
                  <button onClick={() => removeFile(doc.key)} className="text-rose-500 p-1">
                    <Trash2 size={18} />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="p-4 md:p-6 bg-slate-50 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <p className="text-[10px] font-semibold uppercase text-slate-400 tracking-widest">Verification Status</p>
          <p className="text-sm font-semibold text-slate-800">
            {Object.values(files).filter(Boolean).length} / {documents.length} 
          </p>
        </div>
        <button
          onClick={handleSubmit}
          disabled={isPending}
          className={`w-full md:w-auto px-5 h-10 rounded-lg text-sm font-semibold text-white transition
            bg-blue-600 hover:bg-blue-700 disabled:opacity-50`}
        >
          {isPending ? "Uploading…" : "Submit for verification"}
        </button>
      </div>
    </div>
  );
};

export default UploadDocuments;