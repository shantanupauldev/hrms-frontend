import { useMemo, useState } from "react";
import {
  useGlobalConfig,
  useUpdateGlobalConfig,
  useAllEmployeeConfigs,
  useToggleEmployeeConfig,
} from "@/hooks/useMonthlySummary";
import { useEmpActiveList } from "@/hooks/useEmployees";
import ErrorState from "@/components/ui/ErrorState";
import Pagination from "@/components/ui/Pagination";
import { FiGlobe, FiUsers, FiMail, FiPlus, FiX, FiSearch } from "react-icons/fi";

const GlobalConfigCard = () => {
  const { data, isLoading, isError } = useGlobalConfig();
  const { mutate: update, isPending } = useUpdateGlobalConfig();
  const [ccInput, setCcInput] = useState("");

  if (isLoading)
    return (
      <div className="flex items-center justify-center h-32">
        <div className="h-6 w-6 border-2 border-slate-200 border-t-blue-500 rounded-full animate-spin" />
      </div>
    );
  if (isError) return <ErrorState />;

  const config = data ?? { enabled: false, extraCcEmails: [] };
  const emails: string[] = config.extraCcEmails ?? [];

  const addEmail = () => {
    const val = ccInput.trim();
    if (!val || emails.includes(val)) return;
    update({ extraCcEmails: [...emails, val] });
    setCcInput("");
  };

  const removeEmail = (email: string) => {
    update({ extraCcEmails: emails.filter((e) => e !== email) });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-5">
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
          <FiGlobe size={16} />
        </div>
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            General Settings
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            Controls whether monthly attendance emails go out to everyone
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between border border-slate-100 rounded-xl px-4 py-3 bg-slate-50/50">
        <div>
          <p className="text-sm font-semibold text-slate-700">Send monthly summary emails</p>
          <p className="text-xs text-slate-500 mt-0.5">
            Turn this off to pause the emails for everyone
          </p>
        </div>
        <button
          disabled={isPending}
          onClick={() => update({ enabled: !config.enabled })}
          className={`relative w-10 h-5 rounded-full transition-colors duration-200 cursor-pointer disabled:opacity-50 ${
            config.enabled ? "bg-blue-600" : "bg-slate-300"
          }`}
        >
          <span
            className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${
              config.enabled ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      <div className="space-y-3">
        <label className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
          <FiMail size={12} className="text-blue-600" /> Also send a copy to
        </label>

        <div className="flex gap-2">
          <input
            type="email"
            value={ccInput}
            onChange={(e) => setCcInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addEmail()}
            placeholder="hr@example.com"
            className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
          <button
            onClick={addEmail}
            disabled={isPending || !ccInput.trim()}
            className="px-3 py-2 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:bg-blue-700 transition-colors disabled:opacity-40 cursor-pointer"
          >
            <FiPlus size={14} />
          </button>
        </div>

        {emails.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {emails.map((email) => (
              <span
                key={email}
                className="flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100"
              >
                {email}
                <button
                  onClick={() => removeEmail(email)}
                  className="hover:text-red-500 transition-colors cursor-pointer"
                >
                  <FiX size={11} />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const EmployeeConfigsTable = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const { data: empData, isLoading: empLoading, isError: empError } =
    useEmpActiveList();
  const { data: configData, isLoading: cfgLoading } = useAllEmployeeConfigs();
  const { mutate: toggle, isPending, variables } = useToggleEmployeeConfig();

  // Build a map of employeeId → enabled from the configs API
  const configMap = useMemo<Record<number, boolean>>(() => {
    const map: Record<number, boolean> = {};
    const list: any[] = configData ?? [];
    list.forEach((c) => {
      map[c.employeeId] = c.enabled;
    });
    return map;
  }, [configData]);

  const employees: any[] = empData?.data ?? empData ?? [];

  const filtered = useMemo(() => {
    if (!search.trim()) return employees;
    const q = search.toLowerCase();
    return employees.filter(
      (e) =>
        e.user?.fullName?.toLowerCase().includes(q) ||
        e.fullName?.toLowerCase().includes(q) ||
        e.name?.toLowerCase().includes(q) ||
        e.email?.toLowerCase().includes(q) ||
        e.officialEmail?.toLowerCase().includes(q) ||
        String(e.id).includes(q),
    );
  }, [employees, search]);

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page, pageSize]);

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  if (empLoading || cfgLoading)
    return (
      <div className="flex items-center justify-center h-32">
        <div className="h-6 w-6 border-2 border-slate-200 border-t-blue-500 rounded-full animate-spin" />
      </div>
    );
  if (empError) return <ErrorState />;

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <FiUsers size={16} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900">
              Employee Settings
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">
              {employees.length} employees · turn emails on or off for each person
            </p>
          </div>
        </div>

        <div className="relative w-full sm:w-auto">
          <FiSearch
            size={13}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />
          <input
            type="text"
            placeholder="Search by name, email, or ID"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-8 pr-3 py-1.5 border border-slate-300 rounded-lg text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 w-full sm:w-56"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-slate-400">
          <FiUsers size={28} className="mb-2 text-slate-300" />
          <p className="text-sm font-semibold">
            {search ? "No employees match your search" : "No employees found"}
          </p>
        </div>
      ) : (
        <>
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/40">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-400">
                    Employee ID
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-400">
                    Name
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-400">
                    Department
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-400">
                    Email
                  </th>
                  <th className="text-center px-5 py-3 text-xs font-semibold text-slate-400">
                    Gets Email
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((emp: any) => {
                  // configMap defaults to true (enabled) if no explicit config exists
                  const enabled = configMap[emp.id] ?? true;
                  const isToggling = isPending && variables?.employeeId === emp.id;
                  const name = emp.user?.fullName ?? emp.fullName ?? emp.name ?? `#${emp.id}`;

                  return (
                    <tr
                      key={emp.id}
                      className="border-b border-slate-50 hover:bg-slate-50/60 transition-colors"
                    >
                      <td className="px-5 py-3 text-slate-400 font-mono text-xs">
                        #{emp.id}
                      </td>
                      <td className="px-5 py-3 font-semibold text-slate-700 whitespace-nowrap">
                        {name}
                      </td>
                      <td className="px-5 py-3 text-slate-500 whitespace-nowrap">
                        {emp.department ?? emp.designation ?? "—"}
                      </td>
                      <td className="px-5 py-3 text-slate-500">
                        {emp.email ?? emp.officialEmail ?? "—"}
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <span
                            className={`text-xs font-semibold ${
                              enabled ? "text-emerald-600" : "text-slate-400"
                            }`}
                          >
                            {enabled ? "On" : "Off"}
                          </span>
                          <button
                            type="button"
                            disabled={isToggling}
                            onClick={() =>
                              toggle({ employeeId: emp.id, enabled: !enabled })
                            }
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
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="md:hidden divide-y divide-slate-100">
            {paginated.map((emp: any) => {
              const enabled = configMap[emp.id] ?? true;
              const isToggling = isPending && variables?.employeeId === emp.id;
              const name = emp.user?.fullName ?? emp.fullName ?? emp.name ?? `#${emp.id}`;

              return (
                <div key={emp.id} className="px-5 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-700 text-sm truncate">{name}</p>
                    <p className="text-xs text-slate-400 truncate mt-0.5">
                      #{emp.id} · {emp.department ?? emp.designation ?? "—"}
                    </p>
                    <p className="text-xs text-slate-400 truncate">
                      {emp.email ?? emp.officialEmail ?? "—"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`text-xs font-semibold ${
                        enabled ? "text-emerald-600" : "text-slate-400"
                      }`}
                    >
                      {enabled ? "On" : "Off"}
                    </span>
                    <button
                      type="button"
                      disabled={isToggling}
                      onClick={() =>
                        toggle({ employeeId: emp.id, enabled: !enabled })
                      }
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
          itemLabel="employees"
        />
      )}
    </div>
  );
};

const ConfigTab = () => (
  <div className="space-y-6">
    <GlobalConfigCard />
    <EmployeeConfigsTable />
  </div>
);

export default ConfigTab;
