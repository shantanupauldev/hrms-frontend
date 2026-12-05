import { useState, type ReactNode } from "react";
import {
  Calendar,
  ChevronDown,
  ClipboardList,
  Pencil,
  Search,
  Trash2,
  User,
  X,
} from "lucide-react";
import {
  useMyDailyUpdates,
  useTeamDailyUpdates,
  useAllDailyUpdates,
  useUpdateDailyUpdate,
  useDeleteDailyUpdate,
} from "@/hooks/useDailyUpdates";
import { useEmpActiveList } from "@/hooks/useEmployees";
import { useCorrectionPolicy } from "@/hooks/useAttendanceCorrection";
import type { DailyUpdateFilter } from "@/serverActions/dailyUpdatesAction";
import Pagination from "../ui/Pagination";
import FormattedTextarea from "../ui/FormattedTextarea";

type ListMode = "MY" | "ALL" | "TEAM";

interface Props {
  mode: ListMode;
  employeeId?: number;
  managerId?: number;
}

// Lightweight formatter for **bold** text, "### " headings, and "* " bullet
// lines — avoids pulling in a full markdown parser for what daily updates
// actually use.
const renderInline = (text: string, keyPrefix: string) =>
  text.split(/(\*\*[^*]+\*\*)/g).map((part, i) => {
    const match = part.match(/^\*\*(.+)\*\*$/);
    return match ? (
      <strong key={`${keyPrefix}-${i}`} className="font-semibold text-slate-800">
        {match[1]}
      </strong>
    ) : (
      <span key={`${keyPrefix}-${i}`}>{part}</span>
    );
  });

const renderUpdateText = (text: string) => {
  const lines = text.split("\n");
  const blocks: ReactNode[] = [];
  let bulletBuffer: string[] = [];

  const flushBullets = (key: string) => {
    if (bulletBuffer.length === 0) return;
    blocks.push(
      <ul key={key} className="list-disc pl-5 space-y-1.5 my-2">
        {bulletBuffer.map((b, i) => (
          <li key={i} className="text-sm text-slate-600 leading-relaxed marker:text-slate-300">
            {renderInline(b, `${key}-${i}`)}
          </li>
        ))}
      </ul>,
    );
    bulletBuffer = [];
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();

    const headingMatch = trimmed.match(/^#{1,6}\s+(.*)/);
    if (headingMatch) {
      flushBullets(`ul-${idx}`);
      blocks.push(
        <h4
          key={`h-${idx}`}
          className="text-sm font-semibold text-slate-900 mt-4 mb-1.5 first:mt-0"
        >
          {renderInline(headingMatch[1], `h-${idx}`)}
        </h4>,
      );
      return;
    }

    const bulletMatch = trimmed.match(/^[*-]\s+(.*)/);
    if (bulletMatch) {
      bulletBuffer.push(bulletMatch[1]);
      return;
    }
    flushBullets(`ul-${idx}`);
    if (trimmed.length === 0) return;
    blocks.push(
      <p key={`p-${idx}`} className="text-sm text-slate-600 leading-relaxed my-1.5">
        {renderInline(trimmed, `p-${idx}`)}
      </p>,
    );
  });
  flushBullets("ul-end");

  return <div className="[&>*:first-child]:mt-0">{blocks}</div>;
};

const formatDate = (dateStr: string) => {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};

const DailyUpdatesList = ({ mode, employeeId, managerId }: Props) => {
  const { data: policy } = useCorrectionPolicy();
  const minDailyUpdateLength = policy?.minDailyUpdateLength ?? 100;

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [filterEmployeeId, setFilterEmployeeId] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  const { mutate: updateUpdate, isPending: isSaving } = useUpdateDailyUpdate();
  const { mutate: deleteUpdate, isPending: isDeleting } = useDeleteDailyUpdate();

  const canEdit = mode === "MY" && !!employeeId;

  const startEdit = (item: any) => {
    setEditingId(item.id);
    setEditText(item.dailyUpdate);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  const isEditTextTooShort = editText.trim().length < minDailyUpdateLength;

  const saveEdit = (id: number) => {
    if (!employeeId || isEditTextTooShort) return;
    updateUpdate(
      { id, employeeId, dailyUpdate: editText.trim() },
      { onSuccess: cancelEdit },
    );
  };

  const confirmDelete = (id: number) => {
    if (!employeeId) return;
    deleteUpdate({ id, employeeId }, { onSuccess: () => setConfirmDeleteId(null) });
  };

  const filter: DailyUpdateFilter = {
    search: search || undefined,
    fromDate: fromDate || undefined,
    toDate: toDate || undefined,
    employeeId: mode === "ALL" && filterEmployeeId ? Number(filterEmployeeId) : undefined,
    page,
    limit,
  };

  const myQuery = useMyDailyUpdates(mode === "MY" ? employeeId : undefined, filter);
  const teamQuery = useTeamDailyUpdates(mode === "TEAM" ? managerId : undefined, filter);
  const allQuery = useAllDailyUpdates(mode === "ALL" ? filter : {});

  const { data, isLoading } = mode === "MY" ? myQuery : mode === "TEAM" ? teamQuery : allQuery;

  const { data: empData, isLoading: empLoading } = useEmpActiveList();
  const employees: any[] = empData?.data ?? empData ?? [];

  const items: any[] = data?.data ?? [];
  const pagination = data?.pagination;
  const total: number = pagination?.total ?? 0;
  const showEmployeeColumn = mode !== "MY";

  const hasActiveFilter = !!(search || fromDate || toDate || filterEmployeeId);

  const clearFilters = () => {
    setSearch("");
    setFromDate("");
    setToDate("");
    setFilterEmployeeId("");
    setPage(1);
  };

  const heading = { MY: "My Daily Updates", TEAM: "Team Daily Updates", ALL: "All Daily Updates" }[mode];

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-slate-100">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <ClipboardList size={16} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">{heading}</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {total} {total === 1 ? "update" : "updates"}
              </p>
            </div>
          </div>
          {hasActiveFilter && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-blue-600 transition-colors cursor-pointer shrink-0"
            >
              <X size={12} /> Clear all
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 mt-4">
          <div className="relative w-full sm:w-auto">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search update text or employee…"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="pl-8 pr-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-700 bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 w-full sm:w-64"
            />
          </div>

          <div className="flex items-center gap-2 bg-white border border-slate-300 rounded-lg px-3 h-[38px] w-full sm:w-auto focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition">
            <Calendar size={14} className="text-slate-400 shrink-0" />
            <input
              type="date"
              value={fromDate}
              onChange={(e) => {
                setFromDate(e.target.value);
                setPage(1);
              }}
              className="border-0 bg-transparent p-0 text-sm text-slate-700 outline-none min-w-0 flex-1"
            />
            <span className="text-slate-400 text-xs shrink-0">to</span>
            <input
              type="date"
              value={toDate}
              onChange={(e) => {
                setToDate(e.target.value);
                setPage(1);
              }}
              className="border-0 bg-transparent p-0 text-sm text-slate-700 outline-none min-w-0 flex-1"
            />
          </div>

          {mode === "ALL" && (
            <div className="relative w-full sm:w-auto">
              <User size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              <select
                value={filterEmployeeId}
                disabled={empLoading}
                onChange={(e) => {
                  setFilterEmployeeId(e.target.value);
                  setPage(1);
                }}
                className="pl-8 pr-8 py-2 border border-slate-300 rounded-lg text-sm text-slate-700 bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer appearance-none w-full sm:w-52 disabled:opacity-60"
              >
                <option value="">{empLoading ? "Loading…" : "All Employees"}</option>
                {employees.map((emp: any) => (
                  <option key={emp.id} value={emp.id}>
                    {(emp.user?.fullName || emp.name || emp.employeeCode) ?? `#${emp.id}`}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
          )}
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-16">
          <div className="h-6 w-6 border-2 border-slate-200 border-t-blue-500 rounded-full animate-spin" />
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-slate-400">
          <ClipboardList size={28} className="mb-2 text-slate-300" />
          <p className="text-sm font-medium text-slate-500">
            {hasActiveFilter ? "No updates match your filters" : "No daily updates yet"}
          </p>
        </div>
      ) : (
        <div
          className={`divide-y divide-slate-100 ${
            mode === "MY" ? "min-h-[500px] max-h-[700px] overflow-y-auto" : ""
          }`}
        >
          {items.map((item: any) => {
            const empName: string = item.employee?.name ?? "—";
            const initials = empName
              .split(" ")
              .map((p: string) => p[0])
              .filter(Boolean)
              .slice(0, 2)
              .join("")
              .toUpperCase();

            return (
              <div key={item.id} className="px-4 md:px-6 py-4 hover:bg-slate-50/80 transition-colors">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {showEmployeeColumn && (
                      <>
                        <div className="h-8 w-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-semibold shrink-0">
                          {initials || "—"}
                        </div>
                        <div className="min-w-0">
                          <span className="font-semibold text-slate-800 text-sm block truncate">{empName}</span>
                          {item.employee?.department && (
                            <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-500 uppercase tracking-wide">
                              {item.employee.department}
                            </span>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold whitespace-nowrap">
                      <Calendar size={12} />
                      {formatDate(item.date)}
                    </span>
                    {canEdit && editingId !== item.id && (
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => startEdit(item)}
                          className="p-1.5 rounded-lg text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-all cursor-pointer"
                          title="Edit"
                        >
                          <Pencil size={13} />
                        </button>
                        {confirmDeleteId === item.id ? (
                          <div className="flex items-center gap-1.5 bg-rose-50 px-2 py-1 rounded-lg border border-rose-100">
                            <button
                              onClick={() => confirmDelete(item.id)}
                              disabled={isDeleting}
                              className="text-[10px] font-black text-rose-600 hover:text-rose-800 uppercase tracking-wider cursor-pointer disabled:opacity-50"
                            >
                              Confirm
                            </button>
                            <span className="text-slate-300 text-xs">|</span>
                            <button
                              onClick={() => setConfirmDeleteId(null)}
                              className="text-[10px] font-black text-slate-400 hover:text-slate-600 uppercase tracking-wider cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setConfirmDeleteId(item.id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-all cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 size={13} />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {editingId === item.id ? (
                  <div className="space-y-2">
                    <FormattedTextarea
                      value={editText}
                      onChange={setEditText}
                      rows={3}
                      autoFocus
                    />
                    <p className={`text-[11px] font-medium ${isEditTextTooShort ? "text-rose-600" : "text-emerald-600"}`}>
                      {editText.trim().length}/{minDailyUpdateLength} characters minimum
                    </p>
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={cancelEdit}
                        className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-500 hover:bg-slate-50 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => saveEdit(item.id)}
                        disabled={isSaving || isEditTextTooShort}
                        className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-semibold cursor-pointer hover:bg-blue-700 disabled:opacity-50"
                      >
                        {isSaving ? "Saving…" : "Save"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className={showEmployeeColumn ? "pl-10.5" : ""}>
                    <div className="bg-slate-50/70 border border-slate-100 rounded-lg px-4 py-2.5">
                      {renderUpdateText(item.dailyUpdate)}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {!isLoading && items.length > 0 && (
        <Pagination
          page={page}
          pageSize={limit}
          total={total}
          onPageChange={setPage}
          onPageSizeChange={(size) => {
            setLimit(size);
            setPage(1);
          }}
          itemLabel="updates"
        />
      )}
    </div>
  );
};

export default DailyUpdatesList;
