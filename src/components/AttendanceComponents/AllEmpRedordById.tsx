import { useState } from "react";
import Spinner from "../ui/Spinner";
import { useNavigate } from "@tanstack/react-router";
import ErrorState from "../ui/ErrorState";
import { useEmployeesList } from "@/hooks/useEmployees";
import {
  MapPin,
  Building,
  Eye,
  CalendarRange,
  Filter,
  X,
} from "lucide-react";

const EMPLOYEE_TYPES = [
  "PERMANENT",
  "CONTRACT",
  "INTERN",
  "PART TIME",
  "PROBATION",
];

const TYPE_COLORS: Record<string, string> = {
  PERMANENT: "bg-emerald-50 text-emerald-600 border-emerald-100",
  CONTRACT: "bg-amber-50 text-amber-600 border-amber-100",
  INTERN: "bg-violet-50 text-violet-600 border-violet-100",
  "PART TIME": "bg-sky-50 text-sky-600 border-sky-100",
  PROBATION: "bg-orange-50 text-orange-600 border-orange-100",
};

const fieldCls =
  "w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";
const selectCls = `${fieldCls} cursor-pointer`;
const labelCls = "text-[11px] font-medium text-slate-500";

const AllEmpRedordById = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [employeeType, setEmployeeType] = useState("");
  const [employmentStatus, setEmploymentStatus] = useState("");
  const [joinFrom, setJoinFrom] = useState("");
  const [joinTo, setJoinTo] = useState("");
  const [page, setPage] = useState(1);
  const limit = 15;

  const { data, isLoading, isError } = useEmployeesList({
    page,
    limit,
    search: search || undefined,
    department: department || undefined,
    employeeType: employeeType || undefined,
    employmentStatus: employmentStatus || undefined,
    joinFrom: joinFrom || undefined,
    joinTo: joinTo || undefined,
  });

  const employees: any[] = data?.data ?? data ?? [];
  const total: number = data?.total ?? 0;
  const totalPages: number = data?.totalPages ?? Math.ceil(total / limit);

  const activeFilters = [
    search,
    department,
    employeeType,
    employmentStatus,
    joinFrom,
    joinTo,
  ].filter(Boolean);
  const hasActiveFilter = activeFilters.length > 0;

  const clearFilters = () => {
    setSearch("");
    setDepartment("");
    setEmployeeType("");
    setEmploymentStatus("");
    setJoinFrom("");
    setJoinTo("");
    setPage(1);
  };

  const handleFilterChange =
    (setter: (v: string) => void) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setter(e.target.value);
      setPage(1);
    };

  if (isError) return <ErrorState />;

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex items-center gap-2.5">
        <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
          <CalendarRange size={18} />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Employee directory
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Look up an employee to view their attendance record
          </p>
        </div>
      </div>

      <div className="p-4 border-b border-slate-100 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Filter size={13} className="text-slate-400" />
            Filters
            {hasActiveFilter && (
              <span className="ml-0.5 h-4 min-w-4 px-1 rounded-full bg-blue-600 text-white text-[10px] font-semibold flex items-center justify-center">
                {activeFilters.length}
              </span>
            )}
          </div>
          {hasActiveFilter && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-blue-600 transition-colors cursor-pointer"
            >
              <X size={12} /> Clear all
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="flex flex-col gap-1">
            <label className={labelCls}>Search</label>
            <input
              type="text"
              placeholder="Name or code…"
              value={search}
              onChange={handleFilterChange(setSearch)}
              className={fieldCls}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className={labelCls}>Department</label>
            <input
              type="text"
              placeholder="e.g. Tech"
              value={department}
              onChange={handleFilterChange(setDepartment)}
              className={fieldCls}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className={labelCls}>Employee type</label>
            <select
              value={employeeType}
              onChange={handleFilterChange(setEmployeeType)}
              className={selectCls}
            >
              <option value="">All types</option>
              {EMPLOYEE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className={labelCls}>Status</label>
            <select
              value={employmentStatus}
              onChange={handleFilterChange(setEmploymentStatus)}
              className={selectCls}
            >
              <option value="">All statuses</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className={labelCls}>Joined from</label>
            <input
              type="date"
              value={joinFrom}
              onChange={handleFilterChange(setJoinFrom)}
              className={fieldCls}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className={labelCls}>Joined to</label>
            <input
              type="date"
              value={joinTo}
              onChange={handleFilterChange(setJoinTo)}
              className={fieldCls}
            />
          </div>
        </div>

        {hasActiveFilter && (
          <div className="flex flex-wrap gap-2 pt-1">
            {search && (
              <Chip
                label={`Search: ${search}`}
                onRemove={() => {
                  setSearch("");
                  setPage(1);
                }}
              />
            )}
            {department && (
              <Chip
                label={`Dept: ${department}`}
                onRemove={() => {
                  setDepartment("");
                  setPage(1);
                }}
              />
            )}
            {employeeType && (
              <Chip
                label={`Type: ${employeeType}`}
                onRemove={() => {
                  setEmployeeType("");
                  setPage(1);
                }}
              />
            )}
            {employmentStatus && (
              <Chip
                label={`Status: ${employmentStatus}`}
                color={employmentStatus === "Active" ? "green" : "red"}
                onRemove={() => {
                  setEmploymentStatus("");
                  setPage(1);
                }}
              />
            )}
            {joinFrom && (
              <Chip
                label={`From: ${joinFrom}`}
                onRemove={() => {
                  setJoinFrom("");
                  setPage(1);
                }}
              />
            )}
            {joinTo && (
              <Chip
                label={`To: ${joinTo}`}
                onRemove={() => {
                  setJoinTo("");
                  setPage(1);
                }}
              />
            )}
          </div>
        )}
      </div>

      {isLoading && (
        <div className="flex justify-center py-16">
          <Spinner />
        </div>
      )}

      {!isLoading && (
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                {["Code", "Employee", "Dept & role", "Type", "Manager"].map(
                  (h) => (
                    <th
                      key={h}
                      className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400"
                    >
                      {h}
                    </th>
                  ),
                )}
                <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-center">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {employees.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-16 text-center text-sm font-medium text-slate-500"
                  >
                    No employees found
                  </td>
                </tr>
              ) : (
                employees.map((emp: any) => (
                  <tr
                    key={emp.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="px-6 py-3 text-xs text-slate-500">
                      {emp.employeeCode}
                    </td>
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-semibold uppercase shrink-0">
                          {emp.user?.fullName?.charAt(0) || "?"}
                        </div>
                        <div>
                          <div className="font-semibold text-slate-800 text-sm">
                            {emp.user?.fullName}
                          </div>
                          <div className="text-xs text-slate-400">
                            {emp.officialEmail ?? emp.user?.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-3">
                      <div className="text-sm text-slate-700">
                        {emp.designation}
                      </div>
                      <div className="text-xs text-slate-400">
                        {emp.department}
                      </div>
                    </td>
                    <td className="px-6 py-3">
                      <span
                        className={`text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full border ${
                          TYPE_COLORS[emp.employeeType] ??
                          "bg-slate-100 text-slate-600 border-slate-200"
                        }`}
                      >
                        {emp.employeeType}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-sm text-slate-600">
                      {emp.manager?.user?.fullName || (
                        <span className="text-slate-300 italic text-xs">
                          Not assigned
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() =>
                            navigate({
                              to: `/attendance-record-monthly/${emp.id}`,
                            })
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-blue-600 transition text-xs font-medium text-slate-600 cursor-pointer"
                        >
                          <CalendarRange size={14} /> Monthly
                        </button>
                        <button
                          onClick={() =>
                            navigate({ to: `/attendance-record/${emp.id}` })
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-xs font-medium cursor-pointer"
                        >
                          <Eye size={14} /> View
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {!isLoading && (
        <div className="lg:hidden flex flex-col p-4 gap-4">
          {employees.length === 0 ? (
            <p className="text-center text-sm font-medium text-slate-500 py-12">
              No employees found
            </p>
          ) : (
            employees.map((emp: any) => (
              <div
                key={emp.id}
                className="border border-slate-200 rounded-xl p-4 bg-white"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-semibold uppercase shrink-0">
                    {emp.user?.fullName?.charAt(0) || "?"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2">
                      <h4 className="font-semibold text-slate-900 text-sm truncate">
                        {emp.user?.fullName}
                      </h4>
                      <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded-full text-slate-600 shrink-0">
                        {emp.employeeCode}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 truncate">
                      {emp.officialEmail ?? emp.user?.email}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-4 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <Building size={14} className="text-slate-400" />
                    <span className="truncate">{emp.department}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={14} className="text-slate-400" />
                    <span className="truncate">{emp.location || "—"}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() =>
                      navigate({
                        to: `/attendance-record-monthly/${emp.id}`,
                      })
                    }
                    className="flex items-center justify-center gap-2 py-2 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer transition"
                  >
                    <CalendarRange size={14} /> Monthly
                  </button>
                  <button
                    onClick={() =>
                      navigate({ to: `/attendance-record/${emp.id}` })
                    }
                    className="flex items-center justify-center gap-2 py-2 bg-blue-600 rounded-lg text-xs font-medium text-white hover:bg-blue-700 cursor-pointer transition"
                  >
                    <Eye size={14} /> View record
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      <div className="px-6 py-3 bg-slate-50/60 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-3">
        <span className="text-xs text-slate-500">
          Total: {total} · Page {page} of {totalPages || 1}
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1}
            className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
          >
            Previous
          </button>
          <button
            onClick={() => setPage((p) => Math.min(totalPages || 1, p + 1))}
            disabled={page >= (totalPages || 1)}
            className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

function Chip({
  label,
  color = "blue",
  onRemove,
}: {
  label: string;
  color?: "blue" | "green" | "red";
  onRemove: () => void;
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    green: "bg-emerald-50 text-emerald-700 border-emerald-100",
    red: "bg-rose-50 text-rose-700 border-rose-100",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[10px] font-medium ${colors[color]}`}
    >
      {label}
      <button
        onClick={onRemove}
        className="hover:bg-slate-500/20 rounded-full p-0.5 transition-colors cursor-pointer"
      >
        <X size={10} />
      </button>
    </span>
  );
}

export default AllEmpRedordById;
