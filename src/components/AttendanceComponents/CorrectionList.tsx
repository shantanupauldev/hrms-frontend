import { useState } from "react";
import dayjs from "dayjs";
import {
  Eye,
  Search,
  Trash2,
  Lock,
  User,
  MapPin,
  CalendarClock,
  X,
} from "lucide-react";
import {
  useAllCorrectionRequests,
  useMyCorrectionRequests,
  useTeamCorrectionRequests,
  useDeleteCorrection,
} from "@/hooks/useAttendanceCorrection";
import type { CorrectionStatus } from "@/serverActions/attendanceCorrectionAction";
import CorrectionActionModal from "./CorrectionActionModal";
import CorrectionReasonModal from "./CorrectionReasonModal";
import Pagination from "../ui/Pagination";

type ListMode = "MY" | "ALL" | "TEAM";

interface Props {
  mode: ListMode;
  employeeId?: number;
  managerId?: number;
  canAction?: boolean;
}

const statusStyle: Record<string, string> = {
  PENDING: "bg-amber-50 text-amber-600 border-amber-100",
  APPROVED: "bg-emerald-50 text-emerald-600 border-emerald-100",
  REJECTED: "bg-rose-50 text-rose-600 border-rose-100",
};

const typeStyle: Record<string, string> = {
  CLOCK_IN: "bg-blue-50 text-blue-600 border-blue-100",
  CLOCK_OUT: "bg-indigo-50 text-indigo-600 border-indigo-100",
};

const CorrectionList = ({ mode, employeeId, managerId, canAction }: Props) => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [status, setStatus] = useState<CorrectionStatus | undefined>(undefined);
  const [searchDraft, setSearchDraft] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<any | null>(null);
  const [activeReason, setActiveReason] = useState<any | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  const { mutate: deleteCorrection, isPending: isDeleting } =
    useDeleteCorrection();

  const myQuery = useMyCorrectionRequests(
    mode === "MY" ? employeeId : undefined,
    page,
    limit,
    status,
    search,
  );
  const allQuery = useAllCorrectionRequests(
    page,
    limit,
    status,
    undefined,
    search,
  );
  const teamQuery = useTeamCorrectionRequests(
    mode === "TEAM" ? managerId : undefined,
    page,
    limit,
    status,
    search,
  );

  const query = mode === "MY" ? myQuery : mode === "ALL" ? allQuery : teamQuery;
  const { data, isLoading } = query;

  const items: any[] = data?.data ?? data?.corrections ?? data ?? [];
  const total: number = data?.total ?? items.length;

  const hasActiveFilter = !!(status || search);

  const applySearch = () => {
    setSearch(searchDraft.trim());
    setPage(1);
  };

  const clearFilters = () => {
    setStatus(undefined);
    setSearchDraft("");
    setSearch("");
    setPage(1);
  };

  const heading = {
    MY: "My requests",
    ALL: "All requests",
    TEAM: "Team requests",
  }[mode];

  if (isLoading) {
    return (
      <div className="py-16 text-center text-sm text-slate-500 animate-pulse">
        Loading correction requests…
      </div>
    );
  }

  return (
    <>
      {selected && (
        <CorrectionActionModal
          correction={selected}
          onClose={() => setSelected(null)}
        />
      )}

      {activeReason && (
        <CorrectionReasonModal
          correction={activeReason}
          typeBadgeClass={typeStyle[activeReason.type] ?? ""}
          statusBadgeClass={statusStyle[activeReason.status] ?? ""}
          onClose={() => setActiveReason(null)}
        />
      )}

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-900">{heading}</h3>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none">
              <Search
                size={13}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
              <input
                type="text"
                placeholder={
                  mode === "MY" ? "Search reason…" : "Search name or reason…"
                }
                value={searchDraft}
                onChange={(e) => setSearchDraft(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && applySearch()}
                className="w-full sm:w-52 pl-8 pr-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-700 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <select
              value={status ?? ""}
              onChange={(e) => {
                setStatus((e.target.value as CorrectionStatus) || undefined);
                setPage(1);
              }}
              className="px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-700 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
            >
              <option value="">All statuses</option>
              <option value="PENDING">Pending</option>
              <option value="APPROVED">Approved</option>
              <option value="REJECTED">Rejected</option>
            </select>

            <button
              onClick={applySearch}
              className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition cursor-pointer"
            >
              Search
            </button>

            {hasActiveFilter && (
              <button
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-slate-200 rounded-lg text-xs font-medium text-slate-500 hover:bg-slate-50 cursor-pointer"
              >
                <X size={12} /> Clear
              </button>
            )}
          </div>
        </div>

        {items.length === 0 ? (
          <div className="py-16 text-center text-sm font-medium text-slate-500">
            {hasActiveFilter
              ? "No correction requests match your filters"
              : "No correction requests found"}
          </div>
        ) : (
          <>
            <div className="block md:hidden divide-y divide-slate-100">
              {items.map((item: any) => (
                <div key={item.id} className="p-4 space-y-3 bg-white">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border uppercase tracking-wide ${
                        typeStyle[item.type] ?? ""
                      }`}
                    >
                      {item.type === "CLOCK_IN" ? "Clock in" : "Clock out"}
                    </span>
                    <span
                      className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border uppercase tracking-wide ${
                        statusStyle[item.status] ?? ""
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <div className="space-y-1">
                    {mode !== "MY" && (
                      <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
                        <User size={14} className="text-slate-400" />
                        {item?.employee?.name ?? "—"}
                      </div>
                    )}
                    <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
                      <div>
                        Date:{" "}
                        <span className="font-mono font-semibold text-slate-700">
                          {item.date}
                        </span>
                      </div>
                      <div className="w-1 h-1 bg-slate-300 rounded-full" />
                      <div>
                        Time:{" "}
                        <span className="font-mono font-semibold text-slate-700">
                          {item.requestedTime?.slice(0, 5) ?? "—"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-2.5 text-xs">
                    <span className="font-medium text-slate-400 uppercase text-[9px] block mb-0.5 tracking-wide">
                      Reason
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="flex-1 text-slate-600 truncate">
                        {item.reason}
                      </span>
                      <button
                        onClick={() => setActiveReason(item)}
                        className="shrink-0 font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                      >
                        Read more
                      </button>
                    </div>
                  </div>

                  {mode !== "MY" && item.exactLocationAddress && (
                    <div className="flex items-start gap-1.5 text-xs text-slate-500">
                      <MapPin
                        size={12}
                        className="text-blue-400 mt-0.5 shrink-0"
                      />
                      <span className="wrap-break-word">
                        {item.exactLocationAddress}
                      </span>
                    </div>
                  )}

                  {mode !== "MY" && item.createdAt && (
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <CalendarClock size={12} className="shrink-0" />
                      <span>
                        Applied:{" "}
                        <span className="font-medium text-slate-600">
                          {dayjs(item.createdAt).format(
                            "DD MMM YYYY, hh:mm A",
                          )}
                        </span>
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                    {mode !== "MY" && canAction && (
                      <button
                        onClick={() => setSelected(item)}
                        className="h-9 px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition cursor-pointer"
                      >
                        <Eye size={14} />
                        Review
                      </button>
                    )}

                    {item.status === "APPROVED" ? (
                      <span className="flex items-center gap-1 text-xs text-slate-300 cursor-not-allowed">
                        <Lock size={12} />
                        Locked
                      </span>
                    ) : confirmDeleteId === item.id ? (
                      <div className="flex items-center gap-2 bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-100">
                        <button
                          onClick={() => {
                            deleteCorrection(item.id);
                            setConfirmDeleteId(null);
                          }}
                          disabled={isDeleting}
                          className="text-xs font-semibold text-rose-600 hover:text-rose-700 uppercase tracking-wide cursor-pointer"
                        >
                          Confirm
                        </button>
                        <span className="text-slate-300 text-xs">|</span>
                        <button
                          onClick={() => setConfirmDeleteId(null)}
                          className="text-xs font-semibold text-slate-500 hover:text-slate-700 uppercase tracking-wide cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setConfirmDeleteId(item.id)}
                        className="h-9 px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-rose-500 bg-rose-50 hover:bg-rose-100 rounded-lg transition cursor-pointer"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    {mode !== "MY" && (
                      <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                        Employee
                      </th>
                    )}
                    <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                      Date
                    </th>
                    <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                      Type
                    </th>
                    <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                      Req. time
                    </th>
                    <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                      Reason
                    </th>
                    {mode !== "MY" && (
                      <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                        Location
                      </th>
                    )}
                    {mode !== "MY" && (
                      <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                        Applied at
                      </th>
                    )}
                    <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                      Status
                    </th>
                    {mode !== "MY" && canAction && (
                      <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                        Review
                      </th>
                    )}
                    <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                      Delete
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {items.map((item: any) => (
                    <tr
                      key={item.id}
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      {mode !== "MY" && (
                        <td className="px-4 py-3 text-sm font-semibold text-slate-800 whitespace-nowrap">
                          {item?.employee?.name ?? "—"}
                        </td>
                      )}
                      <td className="px-4 py-3 text-sm font-mono text-slate-600 whitespace-nowrap">
                        {item.date}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border uppercase whitespace-nowrap ${
                            typeStyle[item.type] ?? ""
                          }`}
                        >
                          {item.type === "CLOCK_IN" ? "Clock in" : "Clock out"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm font-mono text-slate-600 whitespace-nowrap">
                        {item.requestedTime?.slice(0, 5) ?? "—"}
                      </td>
                      <td className="px-4 py-3 max-w-48">
                        <div className="flex items-center gap-2">
                          <span
                            className="flex-1 text-sm text-slate-500 truncate"
                            title={item.reason}
                          >
                            {item.reason}
                          </span>
                          <button
                            onClick={() => setActiveReason(item)}
                            className="shrink-0 text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                          >
                            Read more
                          </button>
                        </div>
                      </td>
                      {mode !== "MY" && (
                        <td className="px-4 py-3 min-w-48 max-w-64">
                          {item.exactLocationAddress ? (
                            <span className="flex items-start gap-1 text-xs text-slate-500">
                              <MapPin
                                size={11}
                                className="text-blue-400 mt-0.5 shrink-0"
                              />
                              <span className="wrap-break-word">
                                {item.exactLocationAddress}
                              </span>
                            </span>
                          ) : (
                            <span className="text-slate-300 text-xs">—</span>
                          )}
                        </td>
                      )}
                      {mode !== "MY" && (
                        <td className="px-4 py-3 whitespace-nowrap text-xs text-slate-500">
                          {item.createdAt
                            ? dayjs(item.createdAt).format(
                                "DD MMM YYYY, hh:mm A",
                              )
                            : "—"}
                        </td>
                      )}
                      <td className="px-4 py-3">
                        <span
                          className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border uppercase ${
                            statusStyle[item.status] ?? ""
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      {mode !== "MY" && canAction && (
                        <td className="px-4 py-3">
                          <button
                            onClick={() => setSelected(item)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 transition cursor-pointer"
                          >
                            <Eye size={13} />
                            Review
                          </button>
                        </td>
                      )}
                      <td className="px-4 py-3">
                        {item.status === "APPROVED" ? (
                          <span
                            title="Cannot delete"
                            className="flex items-center gap-1 text-xs text-slate-300 cursor-not-allowed"
                          >
                            <Lock size={12} />
                            Locked
                          </span>
                        ) : confirmDeleteId === item.id ? (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                deleteCorrection(item.id);
                                setConfirmDeleteId(null);
                              }}
                              disabled={isDeleting}
                              className="text-[10px] font-semibold text-rose-600 hover:text-rose-700 uppercase tracking-wide cursor-pointer"
                            >
                              Confirm
                            </button>
                            <button
                              onClick={() => setConfirmDeleteId(null)}
                              className="text-[10px] font-semibold text-slate-400 hover:text-slate-600 uppercase tracking-wide cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setConfirmDeleteId(item.id)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-500 hover:text-rose-700 transition cursor-pointer"
                          >
                            <Trash2 size={13} />
                            Delete
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {items.length > 0 && (
          <Pagination
            page={page}
            pageSize={limit}
            total={total}
            onPageChange={setPage}
            onPageSizeChange={(size) => {
              setLimit(size);
              setPage(1);
            }}
            itemLabel="requests"
          />
        )}
      </div>
    </>
  );
};

export default CorrectionList;
