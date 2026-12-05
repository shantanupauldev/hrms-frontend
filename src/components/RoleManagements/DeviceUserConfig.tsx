import { useMemo, useState } from "react";
import { Search, Smartphone, X } from "lucide-react";
import Spinner from "@/components/ui/Spinner";
import ErrorState from "@/components/ui/ErrorState";
import Pagination from "@/components/ui/Pagination";
import { useEmpActiveList } from "@/hooks/useEmployees";
import { useDeviceUserConfigs, useToggleDeviceUserConfig } from "@/hooks/useAuth";

const LIMIT = 10;

const DeviceUserConfig = () => {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(LIMIT);

  const {
    data: empData,
    isLoading: empLoading,
    isError: empError,
  } = useEmpActiveList();
  const { data: configData, isLoading: cfgLoading } = useDeviceUserConfigs();
  const { mutate: toggle, isPending, variables } = useToggleDeviceUserConfig();

  const configMap = useMemo<Record<number, boolean>>(() => {
    const map: Record<number, boolean> = {};
    (configData ?? []).forEach((c) => {
      map[c.userId] = c.enabled;
    });
    return map;
  }, [configData]);

  const employees: any[] = (empData?.data ?? empData ?? []).filter(
    (e: any) => e.user?.id,
  );

  const departments = useMemo(() => {
    const set = new Set<string>();
    employees.forEach((e) => {
      if (e.department) set.add(e.department);
    });
    return Array.from(set).sort();
  }, [employees]);

  const filtered = useMemo(() => {
    let list = employees;
    if (department) list = list.filter((e) => e.department === department);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (e) =>
          e.user?.fullName?.toLowerCase().includes(q) ||
          e.user?.email?.toLowerCase().includes(q) ||
          String(e.user?.id).includes(q),
      );
    }
    return list;
  }, [employees, search, department]);

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page, pageSize]);

  const hasActiveFilter = !!(search || department);

  const clearFilters = () => {
    setSearch("");
    setDepartment("");
    setPage(1);
  };

  if (empLoading || cfgLoading) return <Spinner />;
  if (empError) return <ErrorState />;

  const Toggle = ({
    enabled,
    disabled,
    onClick,
  }: {
    enabled: boolean;
    disabled: boolean;
    onClick: () => void;
  }) => (
    <div className="flex items-center gap-2">
      <span
        className={`text-[11px] font-semibold ${
          enabled ? "text-emerald-600" : "text-slate-400"
        }`}
      >
        {enabled ? "On" : "Off"}
      </span>
      <button
        type="button"
        disabled={disabled}
        onClick={onClick}
        className={`relative w-9 h-5 rounded-full transition-colors duration-200 cursor-pointer disabled:opacity-50 ${
          enabled ? "bg-emerald-500" : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${
            enabled ? "translate-x-4" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <Smartphone size={18} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900">
              Per-user overrides
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">
              {filtered.length} of {employees.length} active users · override the
              global policy per person
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-full sm:w-48">
            <Search
              size={13}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search users…"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full pl-8 pr-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <select
            value={department}
            onChange={(e) => {
              setDepartment(e.target.value);
              setPage(1);
            }}
            className="px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
          >
            <option value="">All departments</option>
            {departments.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>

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

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-slate-400">
          <Smartphone size={28} className="mb-2 text-slate-300" />
          <p className="text-sm font-medium text-slate-500">
            {hasActiveFilter
              ? "No active users match your filters"
              : "No active users found"}
          </p>
        </div>
      ) : (
        <>
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    User
                  </th>
                  <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    Email
                  </th>
                  <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    Department
                  </th>
                  <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-center">
                    Device limit
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {paginated.map((emp: any) => {
                  const userId = emp.user.id;
                  const enabled = configMap[userId] ?? true;
                  const isToggling = isPending && variables?.userId === userId;
                  return (
                    <tr
                      key={userId}
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      <td className="px-6 py-3">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-semibold uppercase shrink-0">
                            {emp.user.fullName?.charAt(0)}
                          </div>
                          <div>
                            <div className="font-semibold text-slate-800 text-sm">
                              {emp.user.fullName}
                            </div>
                            <div className="text-xs text-slate-400">
                              #{userId}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-3 text-sm text-slate-500 whitespace-nowrap">
                        {emp.user.email}
                      </td>
                      <td className="px-6 py-3 text-sm text-slate-500 whitespace-nowrap">
                        {emp.department ?? emp.designation ?? "—"}
                      </td>
                      <td className="px-6 py-3">
                        <div className="flex justify-center">
                          <Toggle
                            enabled={enabled}
                            disabled={isToggling}
                            onClick={() =>
                              toggle({ userId, enabled: !enabled })
                            }
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="md:hidden divide-y divide-slate-100">
            {paginated.map((emp: any) => {
              const userId = emp.user.id;
              const enabled = configMap[userId] ?? true;
              const isToggling = isPending && variables?.userId === userId;
              return (
                <div
                  key={userId}
                  className="flex items-center justify-between gap-3 px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-800 text-sm truncate">
                      {emp.user.fullName}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5 truncate">
                      #{userId} · {emp.department ?? emp.designation ?? "—"}
                    </p>
                  </div>
                  <Toggle
                    enabled={enabled}
                    disabled={isToggling}
                    onClick={() => toggle({ userId, enabled: !enabled })}
                  />
                </div>
              );
            })}
          </div>
        </>
      )}

      {filtered.length > 0 && (
        <Pagination
          page={page}
          pageSize={pageSize}
          total={filtered.length}
          onPageChange={setPage}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setPage(1);
          }}
          itemLabel="users"
        />
      )}

      <div className="px-4 py-3 border-t border-slate-100 bg-slate-50/60">
        <p className="text-xs text-slate-500 leading-relaxed">
          The device limit only applies to accounts whose only role is EMPLOYEE.
          MANAGER / HR / ADMIN / SUPER_ADMIN accounts are always exempt
          regardless of this toggle.
        </p>
      </div>
    </div>
  );
};

export default DeviceUserConfig;
