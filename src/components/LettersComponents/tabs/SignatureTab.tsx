import { useRef, useState } from "react";
import { Signature, Upload, CheckCircle2, ImageOff } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useUploadSignature, useGetSignature } from "@/hooks/useHrLetters";

const SignatureTab = () => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);

  const queryClient = useQueryClient();
  const { data: sigData, isLoading: sigLoading } = useGetSignature();
  const { mutate: upload, isPending } = useUploadSignature();

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleSubmit = () => {
    if (!file) return;
    upload(file, {
      onSuccess: () => {
        setFile(null);
        setPreview(null);
        queryClient.invalidateQueries({ queryKey: ["hr-letters-signature"] });
      },
    });
  };

  return (
    <div className="">
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden mb-4">
        <div className="p-5 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2 mb-1">
            <Signature size={18} className="text-blue-600" />
            <h3 className="font-bold text-slate-800">Current Signature</h3>
          </div>
          <p className="text-[10px] font-semibold uppercase text-slate-400 tracking-widest">
            Active signature embedded in generated letters
          </p>
        </div>

        <div className="p-5">
          {sigLoading ? (
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="loading loading-spinner loading-xs" />
              Loading…
            </div>
          ) : sigData?.exists && sigData.base64 ? (
            <div className="flex flex-col items-start gap-3">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 uppercase tracking-widest">
                <CheckCircle2 size={13} />
                Signature on file
              </div>
              <div className="border border-slate-300 rounded-lg p-4 bg-slate-50 inline-block">
                <img
                  src={sigData.base64}
                  alt="Current signature"
                  className="h-20 object-contain"
                />
              </div>
              {sigData.mimeType && (
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                  {sigData.mimeType}
                </p>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <ImageOff size={14} />
              No signature uploaded yet
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2 mb-1">
            <Upload size={18} className="text-blue-600" />
            <h3 className="font-bold text-slate-800">
              {sigData?.exists ? "Replace Signature" : "Upload Signature"}
            </h3>
          </div>
          <p className="text-[10px] font-semibold uppercase text-slate-400 tracking-widest">
            Auto-embedded in all generated letters
          </p>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-xs text-slate-500 font-medium">
            Upload a PNG or JPG signature (max 2 MB). It will be auto-embedded
            in all future generated letters.
          </p>

          <div
            onClick={() => fileRef.current?.click()}
            className="border-2 border-dashed border-slate-300 rounded-lg p-8 flex flex-col items-center gap-3 cursor-pointer hover:border-blue-500 hover:bg-blue-50/40 transition-all"
          >
            {preview ? (
              <img
                src={preview}
                alt="Signature preview"
                className="h-24 object-contain"
              />
            ) : (
              <>
                <Upload size={32} className="text-slate-300" />
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  Click to select file
                </span>
                <span className="text-[10px] text-slate-400">PNG or JPG</span>
              </>
            )}
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg"
              className="hidden"
              onChange={handleFile}
            />
          </div>

          {file && (
            <p className="text-[11px] text-slate-500 font-medium truncate">
              {file.name} ({(file.size / 1024).toFixed(1)} KB)
            </p>
          )}

          <button
            onClick={handleSubmit}
            disabled={!file || isPending}
            className="w-full py-3 bg-blue-600 text-white rounded-lg text-[11px] font-semibold uppercase tracking-wide shadow-md hover:bg-blue-700 disabled:opacity-50 transition-all active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2"
          >
            <Upload size={14} />
            {isPending ? "Uploading…" : "Upload Signature"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignatureTab;
