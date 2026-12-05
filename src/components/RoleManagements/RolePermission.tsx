import { useEffect, useMemo, useState } from "react";
import Spinner from "../ui/Spinner";
import ErrorState from "../ui/ErrorState";
import {
  useRoles,
  useGetPermission,
  useAssignPermissions,
  useRolePermissions,
} from "@/hooks/useRole";
import {
  ShieldCheck,
  Lock,
  ChevronRight,
  Search,
  CheckSquare,
  Square,
  Save,
  ShieldAlert,
  ListChecks,
} from "lucide-react";

const RolePermission = () => {
  const { data: roles, isLoading: roleLoading, isError: roleError } = useRoles();
  const {
    data: permissions,
    isLoading: permLoading,
    isError: permError,
  } = useGetPermission();
  const { mutate, isPending } = useAssignPermissions();

  const [selectedRole, setSelectedRole] = useState<number | null>(null);
  const { data: rolePerms, isLoading: rolePermLoading } = useRolePermissions(
    selectedRole!,
  );

  const [selectedPerms, setSelectedPerms] = useState<number[]>([]);
  const [initialPerms, setInitialPerms] = useState<number[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  const groupedPermissions = useMemo(() => {
    if (!permissions) return {};
    return permissions.reduce((acc: any, perm: any) => {
      if (!acc[perm.module]) acc[perm.module] = [];
      acc[perm.module].push(perm);
      return acc;
    }, {});
  }, [permissions]);

  useEffect(() => {
    if (rolePerms) {
      const ids = rolePerms.map((p: any) => p.id);
      setSelectedPerms(ids);
      setInitialPerms(ids);
    }
  }, [rolePerms]);

  const isAllSystemSelected = useMemo(() => {
    if (!permissions || permissions.length === 0) return false;
    return permissions.every((p: any) => selectedPerms.includes(p.id));
  }, [permissions, selectedPerms]);

  const toggleAllPermissions = () => {
    if (isAllSystemSelected) {
      setSelectedPerms([]);
    } else {
      setSelectedPerms(permissions?.map((p: any) => p.id) || []);
    }
  };

  const togglePermission = (id: number) => {
    setSelectedPerms((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    );
  };

  const toggleModule = (module: string) => {
    const moduleIds = groupedPermissions[module].map((p: any) => p.id);
    const allSelected = moduleIds.every((id: number) =>
      selectedPerms.includes(id),
    );
    if (allSelected) {
      setSelectedPerms((prev) => prev.filter((id) => !moduleIds.includes(id)));
    } else {
      setSelectedPerms((prev) => Array.from(new Set([...prev, ...moduleIds])));
    }
  };

  const hasChanged =
    JSON.stringify([...selectedPerms].sort()) !==
    JSON.stringify([...initialPerms].sort());

  const handleAssign = () => {
    if (!selectedRole || !hasChanged) return;
    mutate({ roleId: selectedRole, permissionIds: selectedPerms });
  };

  if (roleLoading || permLoading) return <Spinner />;
  if (roleError || permError) return <ErrorState />;

  return (
    <div className="grid grid-cols-12 gap-4">
      <div className="col-span-12 lg:col-span-4">
        <div className="bg-white flex flex-col h-[42rem] border border-slate-200 rounded-xl overflow-hidden">
          <div className="p-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-blue-600" />
              <h3 className="text-sm font-semibold text-slate-900">Roles</h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Select a role to map its permissions
            </p>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {roles?.map((role: any) => {
              const active = selectedRole === role.id;
              return (
                <button
                  key={`role-tab-${role.id}`}
                  onClick={() => setSelectedRole(role.id)}
                  className={`w-full text-left p-4 transition-colors flex items-center justify-between group cursor-pointer ${
                    active ? "bg-blue-600" : "bg-white hover:bg-slate-50"
                  }`}
                >
                  <div className="min-w-0">
                    <div
                      className={`text-sm font-semibold truncate ${
                        active ? "text-white" : "text-slate-800"
                      }`}
                    >
                      {role.name}
                    </div>
                    <div
                      className={`text-xs mt-0.5 truncate ${
                        active ? "text-blue-100" : "text-slate-400"
                      }`}
                    >
                      {role.description || "No description"}
                    </div>
                  </div>
                  <ChevronRight
                    size={16}
                    className={
                      active
                        ? "text-white shrink-0"
                        : "text-slate-300 opacity-0 group-hover:opacity-100 shrink-0"
                    }
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-8">
        <div className="bg-white border border-slate-200 rounded-xl min-h-[42rem] flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Lock size={18} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Permission mapping
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Sync roles with granular access keys
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {selectedRole && !rolePermLoading && (
                <button
                  onClick={toggleAllPermissions}
                  className="inline-flex items-center gap-1.5 px-3 h-9 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 transition cursor-pointer whitespace-nowrap"
                >
                  <ListChecks
                    size={14}
                    className={
                      isAllSystemSelected ? "text-blue-600" : "text-slate-400"
                    }
                  />
                  {isAllSystemSelected ? "Clear all" : "Select all"}
                </button>
              )}
              <div className="relative w-full md:w-52">
                <Search
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                  size={13}
                />
                <input
                  type="text"
                  placeholder="Filter keys…"
                  className="w-full pl-8 pr-3 h-9 border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {!selectedRole ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 border border-dashed border-slate-200 rounded-xl bg-slate-50/50 py-16">
                <ShieldAlert size={32} className="mb-3 text-slate-300" />
                <p className="text-sm font-medium text-slate-500">
                  Select a role to begin
                </p>
              </div>
            ) : rolePermLoading ? (
              <div className="h-full flex items-center justify-center">
                <Spinner />
              </div>
            ) : (
              <div
                key={`mapping-grid-${selectedRole}`}
                className="space-y-4 animate-in fade-in duration-300"
              >
                {Object.keys(groupedPermissions).map((module) => {
                  const filteredInModule = groupedPermissions[module].filter(
                    (p: any) =>
                      p.key.toLowerCase().includes(searchTerm.toLowerCase()),
                  );
                  if (filteredInModule.length === 0) return null;

                  return (
                    <div
                      key={`module-section-${module}`}
                      className="border border-slate-200 rounded-xl overflow-hidden"
                    >
                      <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                        <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                          {module}
                        </h4>
                        <button
                          onClick={() => toggleModule(module)}
                          className="text-xs font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
                        >
                          Toggle module
                        </button>
                      </div>

                      <div className="p-3 grid grid-cols-1 md:grid-cols-2 gap-2">
                        {filteredInModule.map((perm: any) => {
                          const checked = selectedPerms.includes(perm.id);
                          return (
                            <label
                              key={`perm-check-${perm.id}`}
                              className={`flex items-center gap-3 p-3 rounded-lg border transition cursor-pointer select-none ${
                                checked
                                  ? "bg-blue-50 border-blue-200"
                                  : "bg-white border-slate-200 hover:border-slate-300"
                              }`}
                            >
                              <span className="shrink-0">
                                {checked ? (
                                  <CheckSquare
                                    size={18}
                                    className="text-blue-600"
                                  />
                                ) : (
                                  <Square
                                    size={18}
                                    className="text-slate-300"
                                  />
                                )}
                              </span>
                              <input
                                type="checkbox"
                                className="hidden"
                                checked={checked}
                                onChange={() => togglePermission(perm.id)}
                              />
                              <span className="flex flex-col min-w-0">
                                <span
                                  className={`text-xs font-semibold uppercase tracking-wide truncate ${
                                    checked ? "text-blue-700" : "text-slate-600"
                                  }`}
                                >
                                  {perm.key}
                                </span>
                                <span className="text-[11px] text-slate-400 truncate">
                                  {perm.description || "System policy key"}
                                </span>
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {selectedRole && !rolePermLoading && (
            <div className="shrink-0 border-t border-slate-200 bg-white px-4 py-3 flex items-center justify-between">
              <p className="text-xs text-slate-500">
                <span
                  className={
                    hasChanged
                      ? "font-semibold text-blue-600"
                      : "font-semibold text-slate-700"
                  }
                >
                  {selectedPerms.length}
                </span>{" "}
                active key{selectedPerms.length === 1 ? "" : "s"}
              </p>
              <button
                disabled={!hasChanged || isPending}
                onClick={handleAssign}
                className={`inline-flex items-center gap-2 px-5 h-10 rounded-lg text-sm font-semibold transition cursor-pointer ${
                  hasChanged
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200"
                }`}
              >
                {isPending ? (
                  <Spinner size="sm" />
                ) : (
                  <>
                    <Save size={16} /> Save changes
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RolePermission;
