import { useEffect, useState } from "react";
import { Search, ShieldAlert, X, Table2, GanttChartSquare, Filter } from "lucide-react";
import { BiBuilding } from "react-icons/bi";
import { useAuthStore } from "../store/auth.store";
import { hasRole, Role } from "@/utils/roleAccess";
import { useEmployeesList } from "@/hooks/useEmployees";
import type { EmployeesListFilter } from "@/serverActions/empAction";
import { computeTenure, formatTenure } from "@/Utility/computeTenure";
import Spinner from "../ui/Spinner";
import ErrorState from "../ui/ErrorState";
import Pagination from "../ui/Pagination";
import ExperienceTimeline from "./ExperienceTimeline";

const LIMIT = 10;
const TIMELINE_LIMIT = 500;

type SortOrder = "ASC" | "DESC";
type ViewMode = "table" | "timeline";

const EmployeeExperience = () => {
  const storedRoles = useAuthStore((s) => s.user?.roles);
  const roles: Role[] = (storedRoles as Role[]) ?? [];
  const isSuperAdmin = hasRole(roles, ["SUPER_ADMIN"]);

  const [viewMode, setViewMode] = useState<ViewMode>("table");
  const [searchDraft, setSearchDraft] = useState("");
  const [deptDraft, setDeptDraft] = useState("");
  const [statusDraft, setStatusDraft] = useState("All");
  const [order, setOrder] = useState<SortOrder>("ASC");

  const [filters, setFilters] = useState<EmployeesListFilter>({
    page: 1,
    limit: LIMIT,
    employmentStatus: "All",
  });

  const { data, isLoading, isError } = useEmployeesList(
    { ...filters, sortBy: "dateOfJoining", order },
    { enabled: viewMode === "table" },
  );

  const timelineQuery = useEmployeesList(
    {
      search: filters.search,
      department: filters.department,
      employmentStatus: filters.employmentStatus,
      sortBy: "dateOfJoining",
      order,
      page: 1,
      limit: TIMELINE_LIMIT,
    },
    { enabled: viewMode === "timeline" },
  );

  const employees: any[] = data?.data ?? [];
  const total: number =
    (viewMode === "timeline" ? timelineQuery.data?.total : data?.total) ?? 0;
  const page = filters.page ?? 1;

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
    setFilters((prev) => ({ ...prev, page: 1, employmentStatus: val || "All" }));
  };

  const resetFilters = () => {
    setSearchDraft("");
    setDeptDraft("");
    setStatusDraft("All");
    setOrder("ASC");
    setFilters({ page: 1, limit: LIMIT, employmentStatus: "All" });
  };

  const activeFilterCount = [
    filters.search,
    filters.department,
    filters.employmentStatus && filters.employmentStatus !== "All"
      ? filters.employmentStatus
      : undefined,
  ].filter(Boolean).length;
  const hasActiveFilters = activeFilterCount > 0;

  if (!isSuperAdmin) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-4">
        <div className="bg-white border border-slate-200 p-8 rounded-xl text-center max-w-sm">
          <div className="h-12 w-12 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto mb-4">
            <ShieldAlert size={24} />
          </div>
          <h2 className="text-sm font-semibold text-slate-900">Access denied</h2>
          <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
            Only super admins can view how long employees have worked here. This
            attempt has been logged.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Employee Work Duration
          </h3>
          <p className="text-sm text-slate-500 mt-0.5">
            How long each of{" "}
            <span className="font-semibold text-blue-600">{total}</span>{" "}
            employees has worked here, based on their joining date
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg w-fit shrink-0">
          <button
            type="button"
            onClick={() => setViewMode("table")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs transition-colors cursor-pointer ${
              viewMode === "table"
                ? "bg-blue-600 text-white font-semibold"
                : "text-slate-600 font-medium hover:bg-white hover:text-slate-900"
            }`}
          >
            <Table2 size={14} /> Table
          </button>
          <button
            type="button"
            onClick={() => setViewMode("timeline")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs transition-colors cursor-pointer ${
              viewMode === "timeline"
                ? "bg-blue-600 text-white font-semibold"
                : "text-slate-600 font-medium hover:bg-white hover:text-slate-900"
            }`}
          >
            <GanttChartSquare size={14} /> Timeline
          </button>
        </div>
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

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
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
                placeholder="Name, code, designation…"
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
            <div className="relative">
              <BiBuilding
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                size={13}
              />
              <input
                type="text"
                placeholder="Department…"
                value={deptDraft}
                onChange={(e) => setDeptDraft(e.target.value)}
                className="w-full pl-8 pr-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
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
              <option value="All">All statuses</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Terminated">Terminated</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-medium text-slate-500">
              Sort by
            </label>
            <select
              value={order}
              onChange={(e) => setOrder(e.target.value as SortOrder)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer bg-white"
            >
              <option value="ASC">Longest-working first</option>
              <option value="DESC">Newest employees first</option>
            </select>
          </div>
        </div>
      </div>

      {viewMode === "timeline" && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="max-h-[600px] overflow-y-auto">
            <ExperienceTimeline
              employees={timelineQuery.data?.data ?? []}
              isLoading={timelineQuery.isLoading}
              isError={timelineQuery.isError}
            />
          </div>
        </div>
      )}

      {viewMode === "table" && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    Employee
                  </th>
                  <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    Department
                  </th>
                  <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    Date of joining
                  </th>
                  <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    Status
                  </th>
                  <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    Time worked
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {isLoading ? (
                  <tr>
                    <td colSpan={5} className="py-16">
                      <Spinner />
                    </td>
                  </tr>
                ) : isError ? (
                  <tr>
                    <td colSpan={5} className="py-16">
                      <ErrorState />
                    </td>
                  </tr>
                ) : employees.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-16 text-center text-sm font-medium text-slate-500"
                    >
                      No employees found
                    </td>
                  </tr>
                ) : (
                  employees.map((emp: any) => {
                    const isRelieved =
                      emp.employmentStatus !== "Active" && emp.relievingDate;
                    const tenure = emp.dateOfJoining
                      ? computeTenure(
                          emp.dateOfJoining,
                          isRelieved ? emp.relievingDate : undefined,
                        )
                      : null;

                    return (
                      <tr
                        key={emp.id}
                        className="hover:bg-slate-50/80 transition-colors"
                      >
                        <td className="px-6 py-3">
                          <div className="flex items-center gap-3">
                            <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-semibold uppercase shrink-0">
                              {emp.user?.fullName?.charAt(0)}
                            </div>
                            <div className="min-w-0">
                              <div className="font-semibold text-slate-800 text-sm truncate">
                                {emp.user?.fullName}
                              </div>
                              <div className="text-xs text-slate-400 truncate">
                                {emp.employeeCode} · {emp.designation}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-3 text-sm text-slate-600">
                          <div className="flex items-center gap-1.5">
                            <BiBuilding className="text-slate-400" />
                            {emp.department || "General"}
                          </div>
                        </td>
                        <td className="px-6 py-3 text-sm text-slate-600 whitespace-nowrap">
                          {emp.dateOfJoining
                            ? new Date(emp.dateOfJoining).toLocaleDateString(
                                "en-IN",
                                {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                },
                              )
                            : "—"}
                        </td>
                        <td className="px-6 py-3">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                              emp.employmentStatus === "Active"
                                ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                                : "bg-rose-50 text-rose-600 border border-rose-100"
                            }`}
                          >
                            {emp.employmentStatus || "Active"}
                          </span>
                        </td>
                        <td className="px-6 py-3">
                          <div className="flex items-center gap-2">
                            <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-100">
                              {formatTenure(tenure)}
                            </span>
                            {isRelieved && (
                              <span className="text-[10px] text-slate-400 italic">
                                as of relieving date
                              </span>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <div className="lg:hidden divide-y divide-slate-100">
            {isLoading ? (
              <div className="py-16">
                <Spinner />
              </div>
            ) : isError ? (
              <div className="py-16">
                <ErrorState />
              </div>
            ) : employees.length === 0 ? (
              <p className="py-16 text-center text-sm font-medium text-slate-500">
                No employees found
              </p>
            ) : (
              employees.map((emp: any) => {
                const isRelieved =
                  emp.employmentStatus !== "Active" && emp.relievingDate;
                const tenure = emp.dateOfJoining
                  ? computeTenure(
                      emp.dateOfJoining,
                      isRelieved ? emp.relievingDate : undefined,
                    )
                  : null;

                return (
                  <div key={emp.id} className="p-4">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-semibold uppercase shrink-0">
                          {emp.user?.fullName?.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <div className="font-semibold text-slate-800 text-sm truncate">
                            {emp.user?.fullName}
                          </div>
                          <div className="text-xs text-slate-400 truncate">
                            {emp.employeeCode} · {emp.designation}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                          emp.employmentStatus === "Active"
                            ? "bg-emerald-50 text-emerald-600 border-emerald-100"
                            : "bg-rose-50 text-rose-600 border-rose-100"
                        }`}
                      >
                        {emp.employmentStatus || "Active"}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 mb-2">
                      <span className="flex items-center gap-1.5">
                        <BiBuilding className="text-slate-400" />
                        {emp.department || "General"}
                      </span>
                      <span className="text-slate-300">·</span>
                      <span>
                        Joined{" "}
                        {emp.dateOfJoining
                          ? new Date(emp.dateOfJoining).toLocaleDateString(
                              "en-IN",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              },
                            )
                          : "—"}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-100">
                        {formatTenure(tenure)}
                      </span>
                      {isRelieved && (
                        <span className="text-[10px] text-slate-400 italic">
                          as of relieving date
                        </span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {!isLoading && !isError && (
            <Pagination
              page={page}
              pageSize={filters.limit ?? LIMIT}
              total={total}
              onPageChange={(p) =>
                setFilters((prev) => ({ ...prev, page: p }))
              }
              onPageSizeChange={(size) =>
                setFilters((prev) => ({ ...prev, page: 1, limit: size }))
              }
              itemLabel="employees"
            />
          )}
        </div>
      )}
    </div>
  );
};

export default EmployeeExperience;
