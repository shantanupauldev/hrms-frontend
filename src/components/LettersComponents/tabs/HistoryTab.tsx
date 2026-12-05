import { useState } from "react";
import {
  History,
  User,
  Search,
  CalendarDays,
  RefreshCw,
  Trash2,
  Mail,
} from "lucide-react";
import Spinner from "@/components/ui/Spinner";
import ErrorState from "@/components/ui/ErrorState";
import { useEmpActiveList } from "@/hooks/useEmployees";
import {
  useLetterHistory,
  useResendLetter,
  useDeleteLetter,
} from "@/hooks/useHrLetters";

const letterTypeBadge = (type: string) => {
  const base =
    "px-2.5 py-1 rounded-lg text-[10px] font-semibold uppercase tracking-wide border";
  return type === "EXPERIENCE"
    ? `${base} bg-blue-50 text-blue-700 border-blue-100`
    : `${base} bg-violet-50 text-violet-700 border-violet-100`;
};

const HistoryTab = () => {
  const [empSearch, setEmpSearch] = useState("");
  const [filterEmpId, setFilterEmpId] = useState<number | undefined>(undefined);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  const { data: empData } = useEmpActiveList();
  const { data: history, isLoading, isError } = useLetterHistory(filterEmpId);
  const { mutate: resend, isPending: isResending } = useResendLetter();
  const { mutate: deleteLetter, isPending: isDeleting } = useDeleteLetter();

  const letters: any[] = Array.isArray(history) ? history : (history?.data ?? []);

  const filtered = empSearch
    ? letters.filter((l: any) =>
        l.employeeName?.toLowerCase().includes(empSearch.toLowerCase()) ||
        l.refNo?.toLowerCase().includes(empSearch.toLowerCase()),
      )
    : letters;

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col">
      <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <History size={18} className="text-blue-600" />
          <div>
            <h3 className="font-bold text-slate-800">Letters History</h3>
            <p className="text-[10px] font-semibold uppercase text-slate-400 tracking-widest mt-0.5">
              {letters.length} record{letters.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="relative">
            <User className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" size={13} />
            <select
              value={filterEmpId ?? ""}
              onChange={(e) =>
                setFilterEmpId(e.target.value ? Number(e.target.value) : undefined)
              }
              className="appearance-none pl-8 pr-8 py-2 bg-white border border-slate-300 rounded-lg text-xs font-bold text-slate-700 outline-none cursor-pointer transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            >
              <option value="">All Employees</option>
              {(empData?.data || empData || []).map((emp: any) => (
                <option key={emp.id} value={emp.id}>
                  {emp.user?.fullName || emp.name}
                </option>
              ))}
            </select>
          </div>

          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" size={13} />
            <input
              type="text"
              placeholder="Search name / ref no…"
              value={empSearch}
              onChange={(e) => setEmpSearch(e.target.value)}
              className="pl-8 pr-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-bold text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 w-44"
            />
          </div>
        </div>
      </div>

      <div className="hidden md:block overflow-x-auto flex-1">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 text-[10px] font-semibold uppercase tracking-wide text-slate-500 border-b border-slate-200">
              <th className="p-4 pl-5">Employee</th>
              <th className="p-4">Type</th>
              <th className="p-4">Issue Date</th>
              <th className="p-4">Sent To</th>
              <th className="p-4">Generated</th>
              <th className="p-4 pr-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {isLoading ? (
              <tr><td colSpan={6} className="py-12"><Spinner /></td></tr>
            ) : isError ? (
              <tr><td colSpan={6} className="py-12"><ErrorState /></td></tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-12 text-center text-sm font-bold text-slate-400">
                  No letters found
                </td>
              </tr>
            ) : (
              filtered.map((letter: any) => (
                <tr key={letter.id} className="hover:bg-blue-50/40 transition-colors">
                  <td className="p-4 pl-5">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 bg-slate-100 rounded-lg flex items-center justify-center text-slate-500 font-bold text-sm uppercase shrink-0">
                        {(letter.employeeName || "?").charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 text-sm">{letter.employeeName || "—"}</p>
                        <p className="text-[10px] font-mono text-slate-400 tracking-tight">{letter.refNo}</p>
                      </div>
                    </div>
                  </td>

                  <td className="p-4">
                    <span className={letterTypeBadge(letter.letterType)}>
                      {letter.letterType}
                    </span>
                  </td>

                  {/* Issue date — already formatted string from API */}
                  <td className="p-4">
                    <div className="flex items-center gap-1.5 text-slate-600 text-xs font-medium">
                      <CalendarDays size={13} className="text-slate-300" />
                      {letter.issueDate || "—"}
                    </div>
                  </td>

                  <td className="p-4">
                    <div className="flex items-center gap-1.5 text-slate-500 text-xs font-medium">
                      <Mail size={12} className="text-slate-300 shrink-0" />
                      <span className="truncate max-w-40">{letter.sentToEmail || "—"}</span>
                    </div>
                  </td>

                  <td className="p-4 text-xs text-slate-400 font-medium">
                    {letter.createdAt
                      ? new Date(letter.createdAt).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })
                      : "—"}
                  </td>

                  <td className="p-4 pr-5">
                    {confirmDeleteId === letter.id ? (
                      <div className="flex items-center gap-1.5 justify-end">
                        <span className="text-[10px] font-semibold text-rose-600 uppercase tracking-widest">
                          Delete?
                        </span>
                        <button
                          onClick={() => {
                            deleteLetter(letter.id, { onSettled: () => setConfirmDeleteId(null) });
                          }}
                          disabled={isDeleting}
                          className="px-2 py-1 bg-rose-600 text-white rounded-lg text-[10px] font-semibold uppercase cursor-pointer hover:bg-rose-700 disabled:opacity-50"
                        >
                          Yes
                        </button>
                        <button
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-1 border border-slate-300 rounded-lg text-[10px] font-bold text-slate-600 cursor-pointer hover:bg-slate-50"
                        >
                          No
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 justify-end">

                        <button
                          onClick={() => resend(letter.id)}
                          disabled={isResending}
                          title="Resend to employee"
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-200 transition-all cursor-pointer disabled:opacity-50"
                        >
                          <RefreshCw size={13} />
                        </button>

                        <button
                          onClick={() => setConfirmDeleteId(letter.id)}
                          title="Delete record"
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition-all cursor-pointer"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="md:hidden p-4 space-y-3">
        {isLoading ? (
          <Spinner />
        ) : filtered.length === 0 ? (
          <p className="text-center text-sm font-bold text-slate-400 py-8">No letters found</p>
        ) : (
          filtered.map((letter: any) => (
            <div key={letter.id} className="border border-slate-300 rounded-lg p-4 bg-white space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-bold text-slate-800 text-sm">{letter.employeeName || "—"}</p>
                  <p className="text-[10px] font-mono text-slate-400">{letter.refNo}</p>
                </div>
                <span className={letterTypeBadge(letter.letterType)}>
                  {letter.letterType}
                </span>
              </div>

              <div className="bg-slate-50 rounded-lg p-3 space-y-1.5 border border-slate-100">
                <div className="flex justify-between text-[11px]">
                  <span className="font-bold text-slate-400 uppercase tracking-widest">Issue Date</span>
                  <span className="font-bold text-slate-700">{letter.issueDate || "—"}</span>
                </div>
                <div className="flex justify-between text-[11px] gap-2">
                  <span className="font-bold text-slate-400 uppercase tracking-widest shrink-0">Sent To</span>
                  <span className="font-medium text-slate-600 text-right truncate">{letter.sentToEmail || "—"}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => resend(letter.id)}
                  disabled={isResending}
                  className="flex-1 py-2 flex items-center justify-center gap-1.5 border border-slate-300 rounded-lg text-xs font-bold text-slate-600 cursor-pointer hover:bg-emerald-50 hover:text-emerald-600 disabled:opacity-50"
                >
                  <RefreshCw size={12} /> Resend
                </button>
                <button
                  onClick={() => setConfirmDeleteId(letter.id)}
                  className="flex-1 py-2 flex items-center justify-center gap-1.5 border border-slate-300 rounded-lg text-xs font-bold text-slate-600 cursor-pointer hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 size={12} /> Delete
                </button>
              </div>

              {confirmDeleteId === letter.id && (
                <div className="flex items-center gap-2 bg-rose-50 border border-rose-100 rounded-lg p-3">
                  <span className="text-xs font-bold text-rose-700 flex-1">Confirm delete?</span>
                  <button
                    onClick={() => deleteLetter(letter.id, { onSettled: () => setConfirmDeleteId(null) })}
                    disabled={isDeleting}
                    className="px-3 py-1.5 bg-rose-600 text-white rounded-lg text-xs font-semibold cursor-pointer disabled:opacity-50"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => setConfirmDeleteId(null)}
                    className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-bold text-slate-600 cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HistoryTab;
