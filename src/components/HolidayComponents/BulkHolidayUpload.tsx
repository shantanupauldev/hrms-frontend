import { useState } from "react";
import { useUploadHolidayExcel } from "@/hooks/useClientHooks";
import { FileSpreadsheet, UploadCloud, FileCheck, X, Download } from "lucide-react";

const BulkHolidayUpload = () => {
  const currentYear = new Date().getFullYear();
  const { mutate: uploadExcel, isPending } = useUploadHolidayExcel(currentYear);

  const [file, setFile] = useState<File | null>(null);

  const handleUpload = () => {
    if (!file) return;
    uploadExcel(file);
  };

  const handleRemove = () => setFile(null);

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <FileSpreadsheet size={18} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Bulk import</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Upload an Excel file to add many holidays
            </p>
          </div>
        </div>
        <button className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700 transition-colors cursor-pointer">
          <Download size={14} /> Template
        </button>
      </div>

      <div className="p-4">
        {!file ? (
          <label className="group relative flex flex-col items-center justify-center w-full h-44 border-2 border-dashed border-slate-300 rounded-xl bg-slate-50 hover:bg-blue-50/40 hover:border-blue-300 transition cursor-pointer">
            <div className="flex flex-col items-center justify-center">
              <div className="h-11 w-11 rounded-full bg-white border border-slate-200 flex items-center justify-center mb-3 group-hover:border-blue-200 transition">
                <UploadCloud
                  className="text-slate-400 group-hover:text-blue-500"
                  size={24}
                />
              </div>
              <p className="text-sm font-medium text-slate-700 mb-0.5">
                Click to upload Excel
              </p>
              <p className="text-xs text-slate-400">
                XLSX or XLS only, max 10 MB
              </p>
            </div>
            <input
              type="file"
              accept=".xlsx,.xls"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="hidden"
            />
          </label>
        ) : (
          <div className="flex items-center justify-between p-4 bg-emerald-50 border border-emerald-100 rounded-xl">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="h-9 w-9 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                <FileCheck size={18} />
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-medium text-emerald-800 truncate">
                  {file.name}
                </p>
                <p className="text-xs text-emerald-600">
                  {(file.size / 1024).toFixed(1)} KB · ready to import
                </p>
              </div>
            </div>
            <button
              onClick={handleRemove}
              aria-label="Remove file"
              className="p-1.5 rounded-lg text-emerald-500 hover:text-rose-500 hover:bg-white transition cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>
        )}

        <div className="mt-4 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400">
            The day of week is calculated automatically.
          </p>
          <button
            onClick={handleUpload}
            disabled={!file || isPending}
            className="w-full md:w-auto px-5 h-10 rounded-lg text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition cursor-pointer"
          >
            {isPending ? "Uploading…" : "Start import"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BulkHolidayUpload;
