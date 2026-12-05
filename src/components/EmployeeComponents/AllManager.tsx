import { useState, useCallback, useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
import { BiChevronRight, BiBuilding, BiMap, BiBadgeCheck } from "react-icons/bi";
import {
  Search,
  Filter,
  X,
  ArrowUp,
  ArrowDown,
  ArrowUpDown,
  UserX,
} from "lucide-react";
import Spinner from "../ui/Spinner";
import ErrorState from "../ui/ErrorState";
import { useManagersProfile } from "@/hooks/useEmployees";
import type { ManagersFilter } from "@/serverActions/userActions";

const LIMIT = 20;

type SortBy = "fullName" | "createdAt";

const AllManager = () => {
  const navigate = useNavigate();

  const [searchDraft, setSearchDraft] = useState("");
  const [deptDraft, setDeptDraft] = useState("");
  const [statusDraft, setStatusDraft] = useState("Active");

  const [filters, setFilters] = useState<ManagersFilter>({
    page: 1,
    limit: LIMIT,
    employmentStatus: "Active",
    sortBy: "fullName",
    order: "ASC",
  });

  const { data, isLoading, isError } = useManagersProfile(filters);

  const managers: any[] = Array.isArray(data) ? data : (data?.data ?? []);
  const total: number = data?.total ?? managers.length;
  const currentPage: number = filters.page ?? 1;
  const totalPages = Math.ceil(total / LIMIT);

  const goToTeam = useCallback(
    (id: any) => navigate({ to: `/team/${id}` }),
    [navigate],
  );

  // live-filter: search & department auto-apply after the user stops typing
  useEffect(() => {
    const t = setTimeout(() => {
      setFilters((prev) => ({
        ...prev,
        page: 1,
        search: searchDraft || undefined,
        department: deptDraft || undefined,
      }));
    }, 500);
    return () => clearTimeout(t);
  }, [searchDraft, deptDraft]);

  const setStatus = (val: string) => {
    setStatusDraft(val);
    setFilters((prev) => ({
      ...prev,
      page: 1,
      employmentStatus: val || undefined,
    }));
  };

  const resetFilters = () => {
    setSearchDraft("");
    setDeptDraft("");
    setStatusDraft("Active");
    setFilters({
      page: 1,
      limit: LIMIT,
      employmentStatus: "Active",
      sortBy: "fullName",
      order: "ASC",
    });
  };

  const setSort = (sortBy: SortBy) => {
    setFilters((prev) => ({
      ...prev,
      page: 1,
      sortBy,
      order: prev.sortBy === sortBy && prev.order === "ASC" ? "DESC" : "ASC",
    }));
  };

  const setPage = (p: number) => setFilters((prev) => ({ ...prev, page: p }));

  const activeFilterCount = [
    filters.search,
    filters.department,
    filters.employmentStatus && filters.employmentStatus !== "Active"
      ? filters.employmentStatus
      : undefined,
  ].filter(Boolean).length;
  const hasActiveFilters = activeFilterCount > 0;

  const sortIcon = (col: SortBy) => {
    if (filters.sortBy !== col)
      return <ArrowUpDown size={12} className="text-slate-300" />;
    return filters.order === "ASC" ? (
      <ArrowUp size={12} />
    ) : (
      <ArrowDown size={12} />
    );
  };

  return (
    <div className="w-full space-y-4">
      <div>
        <h2 className="text-lg font-bold text-slate-900">Management Directory</h2>
        <p className="text-sm text-slate-500 mt-0.5">
          Everyone who manages a team ·{" "}
          <span className="font-semibold text-blue-600">{total}</span> manager
          {total !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="p-4 bg-white border border-slate-200 rounded-xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Filter size={13} className="text-slate-400" />
            Filters
            {hasActiveFilters && (
              <span className="ml-0.5 h-4 min-w-4 px-1 rounded-full bg-blue-600 text-white text-[10px] font-semibold flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-blue-600 cursor-pointer transition-colors"
            >
              <X size={12} />
              Clear all
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="col-span-2 sm:col-span-1 flex flex-col gap-1">
            <label className="text-[11px] font-medium text-slate-500">
              Search
            </label>
            <div className="relative">
              <Search
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                size={13}
              />
              <input
                type="text"
                aria-label="Search managers by name, email or code"
                placeholder="Name, email, code…"
                value={searchDraft}
                onChange={(e) => setSearchDraft(e.target.value)}
                className="w-full pl-8 pr-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-medium text-slate-500">
              Department
            </label>
            <input
              type="text"
              placeholder="Department…"
              value={deptDraft}
              onChange={(e) => setDeptDraft(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-medium text-slate-500">
              Status
            </label>
            <select
              value={statusDraft}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer bg-white"
            >
              <option value="">All statuses</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      <div className="hidden md:block bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Employee code
              </th>
              <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide">
                <button
                  type="button"
                  onClick={() => setSort("fullName")}
                  className={`flex items-center gap-1.5 cursor-pointer transition-colors ${
                    filters.sortBy === "fullName"
                      ? "text-blue-600"
                      : "text-slate-400 hover:text-slate-600"
                  }`}
                >
                  Manager {sortIcon("fullName")}
                </button>
              </th>
              <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Department &amp; role
              </th>
              <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Status
              </th>
              <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide">
                <button
                  type="button"
                  onClick={() => setSort("createdAt")}
                  className={`flex items-center gap-1.5 cursor-pointer transition-colors ${
                    filters.sortBy === "createdAt"
                      ? "text-blue-600"
                      : "text-slate-400 hover:text-slate-600"
                  }`}
                >
                  Joined {sortIcon("createdAt")}
                </button>
              </th>
              <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {isLoading ? (
              <tr>
                <td colSpan={6} className="py-16">
                  <Spinner />
                </td>
              </tr>
            ) : isError ? (
              <tr>
                <td colSpan={6} className="py-16">
                  <ErrorState />
                </td>
              </tr>
            ) : managers.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-16">
                  <div className="flex flex-col items-center gap-2 text-center">
                    <UserX size={28} className="text-slate-300" />
                    <p className="text-sm font-medium text-slate-600">
                      No managers found
                    </p>
                    {hasActiveFilters ? (
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="mt-1 text-xs font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
                      >
                        Clear all filters
                      </button>
                    ) : (
                      <p className="text-xs text-slate-400">
                        No one manages a team yet.
                      </p>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              managers.map((manager: any) => (
                <tr
                  key={manager.id}
                  onClick={() => goToTeam(manager.id)}
                  className="group cursor-pointer hover:bg-slate-50/80 transition-colors"
                >
                  <td className="px-6 py-3 text-xs text-slate-400 group-hover:text-blue-600 transition-colors">
                    {manager.employeeCode}
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-semibold uppercase shrink-0">
                        {manager.user?.fullName?.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-800 text-sm">
                          {manager.user?.fullName}
                        </div>
                        <div className="text-xs text-slate-400">
                          {manager.officialEmail}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <div className="text-sm text-slate-700">
                      {manager.department}
                    </div>
                    <div className="text-xs text-slate-400">
                      {manager.designation}
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                        manager.employmentStatus === "Active"
                          ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                          : "bg-rose-50 text-rose-600 border border-rose-100"
                      }`}
                    >
                      {manager.employmentStatus}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-xs text-slate-500">
                    {manager.dateOfJoining
                      ? new Date(manager.dateOfJoining).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          },
                        )
                      : "—"}
                  </td>
                  <td className="px-6 py-3 text-right">
                    <span className="text-blue-600 font-medium text-xs inline-flex items-center gap-1 group-hover:underline">
                      View team <BiChevronRight size={16} />
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-3 border-t border-slate-200 bg-slate-50/60">
            <p className="text-xs text-slate-500">
              Page {currentPage} of {totalPages} · {total} managers
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPage(currentPage - 1)}
                disabled={currentPage <= 1}
                className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 cursor-pointer hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => setPage(currentPage + 1)}
                disabled={currentPage >= totalPages}
                className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 cursor-pointer hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="md:hidden grid grid-cols-1 gap-4">
        {isLoading ? (
          <Spinner />
        ) : managers.length === 0 ? (
          <div className="flex flex-col items-center gap-2 text-center py-12">
            <UserX size={28} className="text-slate-300" />
            <p className="text-sm font-medium text-slate-600">
              No managers found
            </p>
          </div>
        ) : (
          managers.map((manager: any) => (
            <div
              key={manager.id}
              onClick={() => goToTeam(manager.id)}
              className="bg-white border border-slate-200 rounded-xl p-4 active:bg-slate-50 transition-colors cursor-pointer"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-semibold uppercase shrink-0">
                    {manager.user?.fullName?.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 leading-tight">
                      {manager.user?.fullName}
                    </h4>
                    <p className="text-xs text-slate-500">
                      {manager.employeeCode}
                    </p>
                  </div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                    manager.employmentStatus === "Active"
                      ? "border-emerald-200 text-emerald-600"
                      : "border-rose-200 text-rose-600"
                  }`}
                >
                  {manager.employmentStatus}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 py-3 border-t border-b border-slate-100 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <BiBuilding className="text-slate-400" />
                  <span className="truncate">{manager.department}</span>
                </div>
                <div className="flex items-center gap-2">
                  <BiBadgeCheck className="text-slate-400" />
                  <span className="truncate">{manager.designation}</span>
                </div>
                <div className="flex items-center gap-2 col-span-2">
                  <BiMap className="text-slate-400" />
                  <span>{manager.location || "Headquarters"}</span>
                </div>
              </div>

              <div className="mt-3 flex justify-end">
                <span className="text-blue-600 text-xs font-medium flex items-center gap-1">
                  Manage team <BiChevronRight size={18} />
                </span>
              </div>
            </div>
          ))
        )}

        {totalPages > 1 && (
          <div className="flex justify-between items-center pt-2">
            <span className="text-[11px] font-medium text-slate-500">
              {currentPage} / {totalPages}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPage(currentPage - 1)}
                disabled={currentPage <= 1}
                className="px-4 py-2 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 disabled:opacity-40"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() => setPage(currentPage + 1)}
                disabled={currentPage >= totalPages}
                className="px-4 py-2 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllManager;
