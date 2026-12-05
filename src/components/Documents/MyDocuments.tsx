import { SERVER_SIDR_API } from "@/config";
import { useDeleteMyDocument, useMyDocuments } from "@/hooks/useUploadDocuments";
import { useDocumentViewStore } from "../store/documentStore";
import {
  FileText,
  ExternalLink,
  Inbox,
  CheckCircle2,
  FileSearch,
  Clock,
  XCircle,
  Trash2,
  Upload,
} from "lucide-react";

const statusMeta = (status?: string) => {
  if (status === "REJECTED") {
    return {
      label: "Rejected",
      icon: <XCircle size={12} />,
      className: "bg-rose-50 text-rose-600 border-rose-100",
    };
  }
  if (status === "APPROVED") {
    return {
      label: "Verified",
      icon: <CheckCircle2 size={12} />,
      className: "bg-emerald-50 text-emerald-600 border-emerald-100",
    };
  }
  return {
    label: "Pending Review",
    icon: <Clock size={12} />,
    className: "bg-amber-50 text-amber-600 border-amber-100",
  };
};

const RejectedActions = ({ type }: { type: string }) => {
  const { mutate: remove, isPending } = useDeleteMyDocument();
  const setActiveView = useDocumentViewStore((s) => s.setActiveView);

  const handleDelete = () => {
    if (!confirm("Delete this rejected document?")) return;
    remove({ type });
  };

  return (
    <div className="flex items-center gap-1.5">
      <button
        onClick={() => setActiveView("UPLOAD")}
        title="Re-upload document"
        className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-600 hover:text-blue-800 bg-blue-50 px-2 py-1 rounded-lg transition-colors cursor-pointer"
      >
        <Upload size={12} /> Re-upload
      </button>
      <button
        onClick={handleDelete}
        disabled={isPending}
        title="Delete document"
        className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-600 hover:text-rose-800 bg-rose-50 px-2 py-1 rounded-lg transition-colors disabled:opacity-50 cursor-pointer"
      >
        <Trash2 size={12} /> Delete
      </button>
    </div>
  );
};

const MyDocuments = () => {
  const { data, isLoading } = useMyDocuments();

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-6 space-y-4">
        <div className="flex items-center gap-2 text-slate-400 animate-pulse">
          <FileSearch size={20} />
          <p className="text-sm font-semibold uppercase tracking-wide">Retrieving Documents...</p>
        </div>
        {[1, 2, 3].map((_, i) => (
          <div key={i} className="h-14 bg-slate-50 border border-slate-100 animate-pulse rounded-lg" />
        ))}
      </div>
    );
  }

  if (!data?.length) {
    return (
      <div className="bg-white rounded-lg border border-dashed border-slate-300 p-12 text-center">
        <Inbox className="mx-auto text-slate-300 mb-3" size={48} />
        <p className="text-slate-500 font-medium italic">No documents uploaded to your profile yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              <th className="p-4 pl-6">Document Name</th>
              <th className="p-4">Reference File</th>
              <th className="p-4 pr-6 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((doc: any, index: number) => {
              const status = statusMeta(doc.status);
              const isRejected = doc.status === "REJECTED";
              return (
                <tr key={index} className="hover:bg-blue-50/40 transition-colors group">
                  <td className="p-4 pl-6">
                    <div className="flex items-center gap-3">
                      <FileText className="text-slate-400 group-hover:text-blue-500 transition-colors" size={18} />
                      <span className="text-sm font-bold text-slate-700 capitalize">
                        {doc.type.toLowerCase().replaceAll("_", " ")}
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <a
                      href={`${SERVER_SIDR_API}/${doc.file}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors bg-blue-50 px-3 py-1.5 rounded-lg"
                    >
                      View Document <ExternalLink size={12} />
                    </a>
                  </td>
                  <td className="p-4 pr-6">
                    <div className="flex flex-col items-center gap-2">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-semibold uppercase rounded-full border ${status.className}`}>
                        {status.icon} {status.label}
                      </span>
                      {isRejected && <RejectedActions type={doc.type} />}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="md:hidden p-4 space-y-4">
        {data.map((doc: any, index: number) => {
          const fileName = doc.file.split("/").pop();
          const status = statusMeta(doc.status);
          const isRejected = doc.status === "REJECTED";
          return (
            <div key={index} className="bg-white border border-slate-300 rounded-lg p-4">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                  <FileText className="text-blue-500" size={18} />
                  <span className="font-bold text-slate-800 text-sm capitalize">
                    {doc.type.toLowerCase().replaceAll("_", " ")}
                  </span>
                </div>
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[9px] font-semibold uppercase rounded-full border ${status.className}`}>
                  {status.icon} {status.label}
                </span>
              </div>

              <div className="flex items-center justify-between bg-slate-50 p-3 rounded-lg border border-slate-100">
                <div className="flex flex-col max-w-[60%]">
                  <span className="text-[10px] font-bold text-slate-400 uppercase leading-none mb-1">Filename</span>
                  <span className="text-[11px] font-mono font-medium text-slate-600 truncate">{fileName}</span>
                </div>
                <a
                  href={`${SERVER_SIDR_API}/${doc.file}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 px-3 py-2 bg-blue-600 text-white rounded-lg text-[11px] font-bold shadow-sm active:scale-95"
                >
                  View <ExternalLink size={12} />
                </a>
              </div>

              {isRejected && (
                <div className="mt-2">
                  <RejectedActions type={doc.type} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyDocuments;