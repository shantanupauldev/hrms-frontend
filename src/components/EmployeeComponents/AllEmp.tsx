import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { BiSolidEditAlt, BiShow, BiMap, BiBuilding, BiMailSend } from "react-icons/bi";
import { FiFilePlus } from "react-icons/fi";
import { Search, Filter, X, ArrowUp, ArrowDown, ArrowUpDown, Users, UserCheck, UserPlus2, UserX } from "lucide-react";
import Spinner from "../ui/Spinner";
import ErrorState from "../ui/ErrorState";
import { useEmployeesList, useEmpActiveList } from "@/hooks/useEmployees";
import EditEmployeeModal from "./EditEmployeeModal";
import CreateEmp from "./CreateEmp";
import { useSendInternshipCertificate } from "@/hooks/useInternship";
import { useGenerateCertificate } from "@/hooks/useTemplates";
import type { EmployeesListFilter } from "@/serverActions/empAction";

const LIMIT = 10;

// Only Employee entity columns the backend actually supports sorting on
// (see employees.service.ts findAll(): it sorts by `employee.${sortBy}`).
const SORTABLE_COLUMNS: { key: NonNullable<EmployeesListFilter["sortBy"]>; label: string }[] = [
  { key: "employeeCode", label: "Employee" },
  { key: "department", label: "Department" },
  { key: "employmentStatus", label: "Status" },
];

const STATUS_STYLES: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-600 border border-emerald-100",
  Inactive: "bg-amber-50 text-amber-600 border border-amber-100",
  Terminated: "bg-rose-50 text-rose-600 border border-rose-100",
};

const STATUS_STYLES_OUTLINE: Record<string, string> = {
  Active: "border-emerald-200 text-emerald-600",
  Inactive: "border-amber-200 text-amber-600",
  Terminated: "border-rose-200 text-rose-600",
};

const monthStart = () => {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), 1).toISOString().slice(0, 10);
};
const monthEnd = () => {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth() + 1, 0).toISOString().slice(0, 10);
};

const AllEmp = () => {
  const navigate = useNavigate();

  // raw input values; search/department are debounced into filters below, the rest apply instantly
  const [searchDraft, setSearchDraft] = useState("");
  const [deptDraft, setDeptDraft] = useState("");
  const [empTypeDraft, setEmpTypeDraft] = useState("");
  const [statusDraft, setStatusDraft] = useState("Active");
  const [joinFromDraft, setJoinFromDraft] = useState("");
  const [joinToDraft, setJoinToDraft] = useState("");

  const [filters, setFilters] = useState<EmployeesListFilter>({
    page: 1,
    limit: LIMIT,
    employmentStatus: "Active",
  });

  const { data, isLoading, isError } = useEmployeesList(filters);
  const { mutate: sendCertificate, isPending: isSending } = useSendInternshipCertificate();
  const { mutate: generate, isPending: isGenerating } = useGenerateCertificate();
  const [editingEmp, setEditingEmp] = useState<any | null>(null);
  const [showCreate, setShowCreate] = useState(false);

  const employees: any[] = data?.data ?? [];
  const total: number = data?.total ?? 0;
  const currentPage: number = filters.page ?? 1;
  const totalPages = Math.ceil(total / LIMIT);

  // Org-wide stats, independent of the filters/pagination above.
  const { data: activeStats } = useEmployeesList({ page: 1, limit: 1, employmentStatus: "Active" });
  const { data: newJoinStats } = useEmployeesList({
    page: 1,
    limit: 1,
    employmentStatus: "All",
    joinFrom: monthStart(),
    joinTo: monthEnd(),
  });

  // Distinct departments across active employees, for the filter dropdown.
  const { data: activeEmpData } = useEmpActiveList();
  const departments = useMemo(() => {
    const list: any[] = activeEmpData?.data ?? activeEmpData ?? [];
    const set = new Set<string>();
    list.forEach((e) => e.department && set.add(e.department));
    return Array.from(set).sort();
  }, [activeEmpData]);

  const toggleSort = (key: NonNullable<EmployeesListFilter["sortBy"]>) => {
    setFilters((prev) => {
      if (prev.sortBy !== key) return { ...prev, sortBy: key, order: "ASC" };
      if (prev.order === "ASC") return { ...prev, order: "DESC" };
      return { ...prev, sortBy: undefined, order: undefined };
    });
  };

  // live-filter: search auto-applies after the user stops typing
  useEffect(() => {
    const t = setTimeout(() => {
      setFilters((prev) => ({
        ...prev,
        page: 1,
        search: searchDraft || undefined,
      }));
    }, 500);
    return () => clearTimeout(t);
  }, [searchDraft]);

  const setJoinFrom = (val: string) => {
    setJoinFromDraft(val);
    setFilters((prev) => ({ ...prev, page: 1, joinFrom: val || undefined }));
  };

  const setJoinTo = (val: string) => {
    setJoinToDraft(val);
    setFilters((prev) => ({ ...prev, page: 1, joinTo: val || undefined }));
  };

  const resetFilters = () => {
    setSearchDraft("");
    setDeptDraft("");
    setEmpTypeDraft("");
    setStatusDraft("Active");
    setJoinFromDraft("");
    setJoinToDraft("");
    setFilters({ page: 1, limit: LIMIT, employmentStatus: "Active" });
  };

  const activeFilterCount = [
    filters.search,
    filters.department,
    filters.employeeType,
    filters.employmentStatus && filters.employmentStatus !== "Active" ? filters.employmentStatus : undefined,
    filters.joinFrom,
    filters.joinTo,
  ].filter(Boolean).length;
  const hasActiveFilters = activeFilterCount > 0;

  const setPage = (p: number) => setFilters((prev) => ({ ...prev, page: p }));

  return (
    <div className="w-full space-y-4">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setShowCreate(true)}
          className="inline-flex items-center gap-2 px-4 h-10 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition cursor-pointer"
        >
          <UserPlus2 size={16} />
          Create Employee
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <div className="flex items-center gap-3 p-4 bg-white border border-slate-200 rounded-xl">
          <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <Users size={18} />
          </div>
          <div>
            <p className="text-lg font-bold text-slate-900 leading-none">{total}</p>
            <p className="text-[11px] font-medium text-slate-400 mt-1">Matching filters</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4 bg-white border border-slate-200 rounded-xl">
          <div className="h-9 w-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <UserCheck size={18} />
          </div>
          <div>
            <p className="text-lg font-bold text-slate-900 leading-none">
              {activeStats?.total ?? "—"}
            </p>
            <p className="text-[11px] font-medium text-slate-400 mt-1">Active employees</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4 bg-white border border-slate-200 rounded-xl col-span-2 md:col-span-1">
          <div className="h-9 w-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <UserPlus2 size={18} />
          </div>
          <div>
            <p className="text-lg font-bold text-slate-900 leading-none">
              {newJoinStats?.total ?? "—"}
            </p>
            <p className="text-[11px] font-medium text-slate-400 mt-1">Joined this month</p>
          </div>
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

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="col-span-2 sm:col-span-1 lg:col-span-2 flex flex-col gap-1">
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
                aria-label="Search employees by name or code"
                placeholder="Name, employee code…"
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
            <select
              value={deptDraft}
              onChange={(e) => {
                const val = e.target.value;
                setDeptDraft(val);
                setFilters((prev) => ({ ...prev, page: 1, department: val || undefined }));
              }}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer bg-white"
            >
              <option value="">All Departments</option>
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-medium text-slate-500">
              Employee Type
            </label>
            <select
              value={empTypeDraft}
              onChange={(e) => {
                const val = e.target.value;
                setEmpTypeDraft(val);
                setFilters((prev) => ({ ...prev, page: 1, employeeType: val || undefined }));
              }}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer bg-white"
            >
              <option value="">All Types</option>
              <option value="Permanent">Permanent</option>
              <option value="Contract">Contract</option>
              <option value="INTERN">Intern</option>
              <option value="Part Time">Part Time</option>
              <option value="Probation">Probation</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-medium text-slate-500">
              Status
            </label>
            <select
              value={statusDraft}
              onChange={(e) => {
                const val = e.target.value;
                setStatusDraft(val);
                setFilters((prev) => ({ ...prev, page: 1, employmentStatus: val || "Active" }));
              }}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer bg-white"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Terminated">Terminated</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-medium text-slate-500">
              Joined From
            </label>
            <input
              type="date"
              value={joinFromDraft}
              onChange={(e) => setJoinFrom(e.target.value)}
              max={joinToDraft || undefined}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-medium text-slate-500">
              Joined To
            </label>
            <input
              type="date"
              value={joinToDraft}
              onChange={(e) => setJoinTo(e.target.value)}
              min={joinFromDraft || undefined}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
        </div>
      </div>

      <div className="hidden lg:block bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              {SORTABLE_COLUMNS.map(({ key, label }) => {
                const isSorted = filters.sortBy === key;
                return (
                  <th key={key} className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide">
                    <button
                      type="button"
                      onClick={() => toggleSort(key)}
                      className={`flex items-center gap-1.5 cursor-pointer transition-colors ${
                        isSorted ? "text-blue-600" : "text-slate-400 hover:text-slate-600"
                      }`}
                    >
                      {label}
                      {!isSorted ? (
                        <ArrowUpDown size={12} className="text-slate-300" />
                      ) : filters.order === "ASC" ? (
                        <ArrowUp size={12} />
                      ) : (
                        <ArrowDown size={12} />
                      )}
                    </button>
                  </th>
                );
              })}
              <th className="px-6 py-3 text-[11px] font-semibold uppercase text-slate-400 tracking-wide">
                Manager
              </th>
              <th className="px-6 py-3 text-[11px] font-semibold uppercase text-slate-400 tracking-wide text-right">
                Actions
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
                <td colSpan={5} className="py-16">
                  <div className="flex flex-col items-center gap-2 text-center">
                    <UserX size={28} className="text-slate-300" />
                    <p className="text-sm font-medium text-slate-600">No employees found</p>
                    {hasActiveFilters ? (
                      <>
                        <p className="text-xs text-slate-400">Try adjusting or clearing your filters.</p>
                        <button
                          type="button"
                          onClick={resetFilters}
                          className="mt-1 text-xs font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
                        >
                          Clear all filters
                        </button>
                      </>
                    ) : (
                      <p className="text-xs text-slate-400">No employees match this view yet.</p>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              employees.map((emp: any) => (
                <tr
                  key={emp.id}
                  className="hover:bg-slate-50/80 transition-colors group"
                >
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-semibold uppercase shrink-0">
                        {emp.user?.fullName?.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-800 text-sm">
                          {emp.user?.fullName}
                        </div>
                        <div className="text-xs text-slate-400">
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
                  <td className="px-6 py-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                        STATUS_STYLES[emp.employmentStatus] ?? STATUS_STYLES.Active
                      }`}
                    >
                      {emp.employmentStatus || "Active"}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-sm text-slate-600">
                    {emp.manager?.user?.fullName ? (
                      <span className="text-slate-700">
                        {emp.manager.user.fullName}
                      </span>
                    ) : (
                      <span className="text-slate-300 italic text-xs">
                        Direct report
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex justify-end gap-1">
                      {emp.employeeType === "INTERN" && (
                        <div className="flex gap-1">
                          <button
                            type="button"
                            disabled={isGenerating}
                            onClick={() => generate({ employeeId: emp.id })}
                            className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition cursor-pointer disabled:opacity-50"
                            title="Generate Certificate PDF"
                            aria-label="Generate certificate PDF"
                          >
                            <FiFilePlus
                              size={18}
                              className={isGenerating ? "animate-pulse" : ""}
                            />
                          </button>
                          <button
                            type="button"
                            disabled={isSending}
                            onClick={() => sendCertificate(emp.id)}
                            className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700 transition disabled:opacity-50 cursor-pointer"
                            title="Send Internship Certificate"
                          >
                            <BiMailSend size={14} />
                            {isSending ? "Sending…" : "Send cert"}
                          </button>
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => navigate({ to: `/emp/${emp.id}` })}
                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition cursor-pointer"
                        title="View Profile"
                        aria-label="View profile"
                      >
                        <BiShow size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingEmp(emp)}
                        className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition cursor-pointer"
                        title="Edit Employee"
                        aria-label="Edit employee"
                      >
                        <BiSolidEditAlt size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-3 border-t border-slate-200 bg-slate-50/60">
            <p className="text-xs text-slate-500">
              Page {currentPage} of {totalPages} · {total} employees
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

      <div className="lg:hidden grid grid-cols-1 gap-4">
        {isLoading ? (
          <Spinner />
        ) : employees.length === 0 ? (
          <div className="flex flex-col items-center gap-2 text-center py-12">
            <UserX size={28} className="text-slate-300" />
            <p className="text-sm font-medium text-slate-600">No employees found</p>
            {hasActiveFilters ? (
              <>
                <p className="text-xs text-slate-400">Try adjusting or clearing your filters.</p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-1 text-xs font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
                >
                  Clear all filters
                </button>
              </>
            ) : (
              <p className="text-xs text-slate-400">No employees match this view yet.</p>
            )}
          </div>
        ) : (
          employees.map((emp: any) => (
            <div
              key={emp.id}
              className="bg-white p-4 rounded-xl border border-slate-200"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-semibold uppercase shrink-0">
                    {emp.user?.fullName?.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">
                      {emp.user?.fullName}
                    </h4>
                    <p className="text-xs text-slate-500">{emp.designation}</p>
                  </div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                    STATUS_STYLES_OUTLINE[emp.employmentStatus] ?? STATUS_STYLES_OUTLINE.Active
                  }`}
                >
                  {emp.employmentStatus || "Active"}
                </span>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <BiBuilding size={16} className="text-slate-400" />
                  <span>{emp.department}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <BiMap size={16} className="text-slate-400" />
                  <span>{emp.location || "Remote"}</span>
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t border-slate-100">
                {emp.employeeType === "INTERN" && (
                  <div className="flex flex-col gap-2 mb-2 w-full">
                    <button
                      type="button"
                      disabled={isGenerating}
                      onClick={() => generate({ employeeId: emp.id })}
                      className="w-full py-2 rounded-lg bg-emerald-50 text-emerald-600 text-xs font-medium border border-emerald-100 disabled:opacity-50 cursor-pointer"
                    >
                      {isGenerating ? "Generating…" : "Generate PDF"}
                    </button>
                    <button
                      type="button"
                      disabled={isSending}
                      onClick={() => sendCertificate(emp.id)}
                      className="w-full py-2 rounded-lg bg-blue-600 text-white text-xs font-medium disabled:opacity-50 cursor-pointer"
                    >
                      {isSending ? "Sending…" : "Send certificate email"}
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => navigate({ to: `/emp/${emp.id}` })}
                  className="flex-1 py-2 rounded-lg border border-slate-200 text-slate-600 text-xs font-medium cursor-pointer hover:bg-slate-50 transition"
                >
                  View profile
                </button>
                <button
                  type="button"
                  onClick={() => setEditingEmp(emp)}
                  className="flex-1 py-2 rounded-lg border border-blue-200 text-blue-600 text-xs font-medium cursor-pointer hover:bg-blue-50 transition"
                >
                  Quick edit
                </button>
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

      {showCreate && (
        <Drawer
          title="Create Employee"
          subtitle="Add a new employee and their linked account"
          onClose={() => setShowCreate(false)}
        >
          <CreateEmp onSuccess={() => setShowCreate(false)} />
        </Drawer>
      )}

      {editingEmp && (
        <Drawer
          title="Edit Employee"
          subtitle={editingEmp?.user?.fullName}
          onClose={() => setEditingEmp(null)}
        >
          <EditEmployeeModal
            emp={editingEmp}
            onClose={() => setEditingEmp(null)}
          />
        </Drawer>
      )}
    </div>
  );
};

function Drawer({
  title,
  subtitle,
  onClose,
  children,
}: {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onClose}
      />
      <div className="absolute right-0 top-0 h-full w-full max-w-2xl bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 shrink-0">
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-slate-900 truncate">
              {title}
            </h3>
            {subtitle && (
              <p className="text-xs text-slate-500 mt-0.5 truncate">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition cursor-pointer shrink-0"
          >
            <X size={18} />
          </button>
        </div>
        <div className="flex-1 min-h-0">{children}</div>
      </div>
    </div>
  );
}

export default AllEmp;
