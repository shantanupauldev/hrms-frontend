import React, { useMemo, useState } from "react";
import { SERVER_SIDR_API } from "@/config";
import { useAllDocuments, useDeleteDocument, useReviewDocument } from "@/hooks/useUploadDocuments";
import {
  ChevronDown,
  ChevronUp,
  User,
  Files,
  ExternalLink,
  Search,
  CheckCircle2,
  XCircle,
  Trash2,
  Clock,
  Eye,
  X,
  Users,
  ShieldCheck,
  FileText,
  PartyPopper,
  ListChecks,
} from "lucide-react";

type EmpStatus = "MISSING" | "PENDING" | "VERIFIED" | "REVIEWED";

const empStatus = (emp: any): EmpStatus => {
  const docs = emp.documents || [];
  if (docs.length === 0) return "MISSING";
  if (docs.some((d: any) => !d.status || d.status === "PENDING")) return "PENDING";
  if (docs.every((d: any) => d.status === "APPROVED")) return "VERIFIED";
  return "REVIEWED";
};

const empStatusMeta: Record<EmpStatus, { label: string; icon: React.ReactNode; className: string }> = {
  MISSING: { label: "Missing", icon: <XCircle size={12} />, className: "bg-rose-50 text-rose-600 border-rose-100" },
  PENDING: { label: "Pending Review", icon: <Clock size={12} />, className: "bg-amber-50 text-amber-600 border-amber-100" },
  VERIFIED: { label: "Verified", icon: <CheckCircle2 size={12} />, className: "bg-emerald-50 text-emerald-600 border-emerald-100" },
  REVIEWED: { label: "Reviewed", icon: <ShieldCheck size={12} />, className: "bg-slate-100 text-slate-500 border-slate-200" },
};

const statusPriority: Record<EmpStatus, number> = { PENDING: 0, MISSING: 1, REVIEWED: 2, VERIFIED: 3 };

const docStatusBadge = (status?: string) => {
  const base =
    "inline-flex items-center gap-1 px-2 py-0.5 text-[9px] font-semibold uppercase rounded-full border whitespace-nowrap";
  if (status === "APPROVED") {
    return `${base} bg-emerald-50 text-emerald-600 border-emerald-100`;
  }
  if (status === "REJECTED") {
    return `${base} bg-rose-50 text-rose-600 border-rose-100`;
  }
  return `${base} bg-amber-50 text-amber-600 border-amber-100`;
};

const isImageFile = (file: string) => /\.(jpe?g|png|gif|webp|bmp)$/i.test(file);
const isPdfFile = (file: string) => /\.pdf$/i.test(file);

const DocumentActions = ({
  employeeId,
  doc,
  onDone,
}: {
  employeeId: number;
  doc: any;
  onDone?: () => void;
}) => {
  const { mutate: review, isPending: isReviewing } = useReviewDocument();
  const { mutate: remove, isPending: isDeleting } = useDeleteDocument();
  const status = doc.status || "PENDING";
  const isApproved = status === "APPROVED";

  const handleDelete = () => {
    if (isApproved) return;
    if (!confirm("Delete this document?")) return;
    remove({ employeeId, type: doc.type }, { onSuccess: onDone });
  };

  return (
    <div className="flex items-center gap-1.5">
      {status !== "APPROVED" && (
        <button
          onClick={() => review({ employeeId, type: doc.type, status: "APPROVED" }, { onSuccess: onDone })}
          disabled={isReviewing}
          title="Approve document"
          className="text-emerald-600 hover:bg-emerald-50 p-1.5 rounded-lg transition-colors disabled:opacity-40 cursor-pointer"
        >
          <CheckCircle2 size={14} />
        </button>
      )}
      {status !== "REJECTED" && (
        <button
          onClick={() => review({ employeeId, type: doc.type, status: "REJECTED" }, { onSuccess: onDone })}
          disabled={isReviewing}
          title="Reject document"
          className="text-rose-500 hover:bg-rose-50 p-1.5 rounded-lg transition-colors disabled:opacity-40 cursor-pointer"
        >
          <XCircle size={14} />
        </button>
      )}
      <button
        onClick={handleDelete}
        disabled={isApproved || isDeleting}
        title={isApproved ? "Approved documents cannot be deleted" : "Delete document"}
        className="text-slate-400 hover:bg-rose-50 hover:text-rose-600 p-1.5 rounded-lg transition-colors disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-slate-400 disabled:cursor-not-allowed cursor-pointer"
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
};

const PreviewModal = ({
  employeeId,
  doc,
  onClose,
}: {
  employeeId: number;
  doc: any;
  onClose: () => void;
}) => {
  const url = `${SERVER_SIDR_API}/${doc.file}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-slate-100">
          <div>
            <p className="text-sm font-bold text-slate-800 capitalize">
              {doc.type.toLowerCase().replaceAll("_", " ")}
            </p>
            <span className={docStatusBadge(doc.status)}>{doc.status || "PENDING"}</span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1 cursor-pointer">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-auto bg-slate-50 flex items-center justify-center min-h-[300px]">
          {isImageFile(doc.file) ? (
            <img src={url} alt={doc.type} className="max-w-full max-h-[60vh] object-contain" />
          ) : isPdfFile(doc.file) ? (
            <iframe src={url} title={doc.type} className="w-full h-[60vh]" />
          ) : (
            <div className="text-center p-8">
              <p className="text-sm text-slate-500 mb-3">Preview not available for this file type.</p>
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-blue-600 font-bold text-sm"
              >
                Open File <ExternalLink size={14} />
              </a>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between p-4 border-t border-slate-100">
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800"
          >
            Open in new tab <ExternalLink size={12} />
          </a>
          <DocumentActions employeeId={employeeId} doc={doc} onDone={onClose} />
        </div>
      </div>
    </div>
  );
};

const PendingCard = ({
  item,
  onPreview,
}: {
  item: any;
  onPreview: () => void;
}) => {
  const { mutate: review, isPending: isReviewing } = useReviewDocument();
  const url = `${SERVER_SIDR_API}/${item.file}`;

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
      <button
        onClick={onPreview}
        className="w-full h-28 bg-slate-50 flex items-center justify-center border-b border-slate-100 cursor-pointer"
      >
        {isImageFile(item.file) ? (
          <img src={url} alt={item.type} className="h-full w-full object-cover" />
        ) : (
          <FileText size={28} className="text-slate-300" />
        )}
      </button>

      <div className="p-3">
        <p className="text-sm font-bold text-slate-800 truncate">{item.employeeName}</p>
        <p className="text-[11px] text-slate-500 capitalize mb-3">
          {item.type.toLowerCase().replaceAll("_", " ")}
        </p>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => review({ employeeId: item.employeeId, type: item.type, status: "APPROVED" })}
            disabled={isReviewing}
            className="flex items-center justify-center gap-1.5 bg-emerald-600 text-white text-xs font-bold py-2 rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50 cursor-pointer"
          >
            <CheckCircle2 size={14} /> Approve
          </button>
          <button
            onClick={() => review({ employeeId: item.employeeId, type: item.type, status: "REJECTED" })}
            disabled={isReviewing}
            className="flex items-center justify-center gap-1.5 bg-rose-50 text-rose-600 text-xs font-bold py-2 rounded-lg hover:bg-rose-100 transition-colors disabled:opacity-50 cursor-pointer"
          >
            <XCircle size={14} /> Reject
          </button>
        </div>
      </div>
    </div>
  );
};

const PendingReviewQueue = ({
  items,
  onPreview,
}: {
  items: any[];
  onPreview: (item: any) => void;
}) => {
  if (items.length === 0) {
    return (
      <div className="m-4 p-6 rounded-xl border border-emerald-100 bg-emerald-50/50 flex items-center gap-3">
        <PartyPopper className="text-emerald-500" size={22} />
        <div>
          <p className="text-sm font-bold text-emerald-700">All caught up!</p>
          <p className="text-xs text-emerald-600/80">No documents are waiting for your review right now.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 border-b border-slate-100">
      <div className="flex items-center gap-2 mb-3">
        <ListChecks size={16} className="text-amber-600" />
        <h3 className="text-sm font-bold text-slate-800">Needs Your Review</h3>
        <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
          {items.length}
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
        {items.map((item) => (
          <PendingCard key={`${item.employeeId}-${item.type}`} item={item} onPreview={() => onPreview(item)} />
        ))}
      </div>
    </div>
  );
};

const AllDocuments = () => {
  const { data, isLoading } = useAllDocuments();
  const [openRow, setOpenRow] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState<EmpStatus | "ALL">("ALL");
  const [preview, setPreview] = useState<{ employeeId: number; doc: any } | null>(null);

  const stats = useMemo(() => {
    const counts: Record<EmpStatus, number> = { MISSING: 0, PENDING: 0, VERIFIED: 0, REVIEWED: 0 };
    (data || []).forEach((emp: any) => {
      counts[empStatus(emp)]++;
    });
    return counts;
  }, [data]);

  const sortedFiltered = useMemo(() => {
    let list = (data || []).filter((emp: any) =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (filter !== "ALL") {
      list = list.filter((emp: any) => empStatus(emp) === filter);
    }

    return [...list].sort((a, b) => statusPriority[empStatus(a)] - statusPriority[empStatus(b)]);
  }, [data, searchTerm, filter]);

  const pendingItems = useMemo(() => {
    return (data || []).flatMap((emp: any) =>
      (emp.documents || [])
        .filter((doc: any) => !doc.status || doc.status === "PENDING")
        .map((doc: any) => ({ ...doc, employeeId: emp.employeeId, employeeName: emp.name }))
    );
  }, [data]);

  if (isLoading) {
    return (
      <div className="p-8 text-center bg-white border border-slate-300 rounded-lg">
        <div className="animate-spin h-6 w-6 border-2 border-blue-600 border-t-transparent rounded-full mx-auto mb-3" />
        <p className="text-slate-500 font-medium uppercase text-[10px] tracking-wide">Loading Employee Records...</p>
      </div>
    );
  }

  const statCards: { key: EmpStatus | "ALL"; label: string; value: number; icon: React.ReactNode; className: string }[] = [
    { key: "ALL", label: "Total Employees", value: data?.length || 0, icon: <Users size={16} />, className: "text-slate-500 border-slate-200" },
    { key: "PENDING", label: "Pending Review", value: stats.PENDING, icon: <Clock size={16} />, className: "text-amber-600 border-amber-200" },
    { key: "MISSING", label: "Missing Submission", value: stats.MISSING, icon: <XCircle size={16} />, className: "text-rose-600 border-rose-200" },
    { key: "VERIFIED", label: "Fully Verified", value: stats.VERIFIED, icon: <CheckCircle2 size={16} />, className: "text-emerald-600 border-emerald-200" },
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      {preview && (
        <PreviewModal
          employeeId={preview.employeeId}
          doc={preview.doc}
          onClose={() => setPreview(null)}
        />
      )}

      <PendingReviewQueue
        items={pendingItems}
        onPreview={(item) => setPreview({ employeeId: item.employeeId, doc: item })}
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 border-b border-slate-100 bg-slate-50/50">
        {statCards.map((card) => (
          <button
            key={card.key}
            onClick={() => setFilter(card.key)}
            className={`flex items-center gap-3 p-3 rounded-lg border text-left transition-colors cursor-pointer ${
              filter === card.key ? "bg-white border-blue-400 ring-2 ring-blue-500/20" : "bg-white/60 border-slate-200 hover:border-slate-300"
            }`}
          >
            <div className={`h-8 w-8 rounded-lg flex items-center justify-center bg-slate-50 ${card.className}`}>
              {card.icon}
            </div>
            <div>
              <p className="text-lg font-bold text-slate-800 leading-none">{card.value}</p>
              <p className="text-[10px] font-semibold uppercase text-slate-400 tracking-wide mt-1">{card.label}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="p-4 border-b border-slate-100 bg-slate-50/50">
        <p className="text-sm font-bold text-slate-800 mb-3">Browse All Employees</p>
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            type="text"
            placeholder="Search employee by name or email..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wide text-slate-400 border-b border-slate-200">
              <th className="p-4 pl-6">Employee Info</th>
              <th className="p-4">Files Count</th>
              <th className="p-4">Submission Status</th>
              <th className="p-4 pr-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sortedFiltered.length === 0 && (
              <tr>
                <td colSpan={4} className="p-8 text-center text-slate-400 italic text-sm">
                  No employees match this filter.
                </td>
              </tr>
            )}
            {sortedFiltered.map((emp: any) => {
              const isOpen = openRow === emp.employeeId;
              const status = empStatus(emp);
              const meta = empStatusMeta[status];

              return (
                <React.Fragment key={emp.employeeId}>
                  <tr
                    className={`transition-colors cursor-pointer ${isOpen ? "bg-blue-50/40" : "hover:bg-slate-50"}`}
                    onClick={() => setOpenRow(isOpen ? null : emp.employeeId)}
                  >
                    <td className="p-4 pl-6">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 bg-slate-100 rounded-lg flex items-center justify-center text-slate-500">
                          <User size={18} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800">{emp.name}</p>
                          <p className="text-[11px] text-slate-500">{emp.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-slate-600 font-medium text-sm">
                        <Files size={14} className="text-slate-400" />
                        {emp.documents.length}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-semibold uppercase rounded-full border ${meta.className}`}>
                        {meta.icon}
                        {meta.label}
                      </span>
                    </td>
                    <td className="p-4 pr-6 text-right">
                      {isOpen ? <ChevronUp size={18} className="inline text-blue-600" /> : <ChevronDown size={18} className="inline text-slate-400" />}
                    </td>
                  </tr>

                  {isOpen && (
                    <tr>
                      <td colSpan={4} className="bg-slate-50/50 p-6 shadow-inner">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {emp.documents.length === 0 ? (
                            <div className="col-span-full py-4 text-center text-slate-400 italic text-sm">No documents available for review.</div>
                          ) : (
                            emp.documents.map((doc: any, i: number) => (
                              <div key={i} className="flex flex-col gap-2 bg-white p-3 rounded-lg border border-slate-200 hover:border-blue-500 transition-colors">
                                <div className="flex justify-between items-start gap-2">
                                  <span className="text-xs font-bold text-slate-700 capitalize">{doc.type.toLowerCase().replaceAll("_", " ")}</span>
                                  <span className={docStatusBadge(doc.status)}>{doc.status || "PENDING"}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <button
                                    onClick={() => setPreview({ employeeId: emp.employeeId, doc })}
                                    className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 text-[11px] font-bold cursor-pointer"
                                  >
                                    <Eye size={14} /> Preview
                                  </button>
                                  <DocumentActions employeeId={emp.employeeId} doc={doc} />
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="lg:hidden p-4 space-y-4">
        {sortedFiltered.length === 0 && (
          <p className="text-center text-slate-400 italic text-sm py-8">No employees match this filter.</p>
        )}
        {sortedFiltered.map((emp: any) => {
          const isOpen = openRow === emp.employeeId;
          const status = empStatus(emp);
          const meta = empStatusMeta[status];

          return (
            <div key={emp.employeeId} className="bg-white border border-slate-300 rounded-lg overflow-hidden">
              <div
                className="p-4 cursor-pointer active:bg-slate-50"
                onClick={() => setOpenRow(isOpen ? null : emp.employeeId)}
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-500">
                      <User size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{emp.name}</p>
                      <p className="text-[11px] text-slate-500">{emp.email}</p>
                    </div>
                  </div>
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[9px] font-semibold uppercase rounded-full border ${meta.className}`}>
                    {meta.icon} {meta.label}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
                  <div className="flex items-center gap-1">
                    <Files size={12} /> {emp.documents.length} Records
                  </div>
                  <div className="text-blue-600 flex items-center gap-1 uppercase tracking-tight">
                    {isOpen ? "Close Details" : "Review Files"} {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </div>
                </div>
              </div>

              {isOpen && (
                <div className="bg-slate-50 p-4 border-t border-slate-100 space-y-2">
                  {emp.documents.length === 0 ? (
                    <p className="text-xs text-slate-400 italic">No files uploaded.</p>
                  ) : (
                    emp.documents.map((doc: any, i: number) => (
                      <div key={i} className="flex flex-col gap-2 bg-white p-3 rounded-lg border border-slate-200">
                        <div className="flex justify-between items-start gap-2">
                          <span className="text-[11px] font-bold text-slate-700 capitalize">{doc.type.toLowerCase().replaceAll("_", " ")}</span>
                          <span className={docStatusBadge(doc.status)}>{doc.status || "PENDING"}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <button
                            onClick={() => setPreview({ employeeId: emp.employeeId, doc })}
                            className="flex items-center gap-1 text-blue-600 text-xs font-bold cursor-pointer"
                          >
                            <Eye size={12} /> Preview
                          </button>
                          <DocumentActions employeeId={emp.employeeId} doc={doc} />
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AllDocuments;
