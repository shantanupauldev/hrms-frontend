import { useMemo, useState } from "react";
import Spinner from "../ui/Spinner";
import ErrorState from "../ui/ErrorState";
import { useUsers } from "@/hooks/useTask";
import { useUserPermissions } from "@/hooks/useRole";
import {
  ShieldCheck,
  Users,
  Search,
  ChevronRight,
  Mail,
  Fingerprint,
  Lock,
} from "lucide-react";

const UserPermissionViewer = () => {
  const { data, isLoading, isError } = useUsers();
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const {
    data: permissions,
    isLoading: permLoading,
    isError: permError,
  } = useUserPermissions(selectedUserId || 0);

  const selectedUser = useMemo(
    () => data?.data?.find((u: any) => u.id === selectedUserId),
    [data, selectedUserId],
  );

  const groupedPermissions = useMemo(() => {
    if (!permissions || !Array.isArray(permissions)) return {};
    return permissions.reduce((acc: any, perm: any) => {
      const moduleName = perm.module || "General";
      if (!acc[moduleName]) acc[moduleName] = [];
      acc[moduleName].push(perm);
      return acc;
    }, {});
  }, [permissions]);

  if (isLoading) return <Spinner />;
  if (isError) return <ErrorState />;

  const employees =
    data?.data?.filter(
      (u: any) =>
        u.roles?.includes("EMPLOYEE") &&
        (u.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          u.email?.toLowerCase().includes(searchTerm.toLowerCase())),
    ) || [];

  return (
    <div className="grid grid-cols-12 gap-4">
      <div className="col-span-12 lg:col-span-4">
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col h-[42rem]">
          <div className="p-4 border-b border-slate-100">
            <div className="flex items-center gap-2 mb-3">
              <Users size={16} className="text-blue-600" />
              <h3 className="text-sm font-semibold text-slate-900">
                User directory
              </h3>
            </div>
            <div className="relative">
              <Search
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                size={13}
              />
              <input
                type="text"
                placeholder="Filter users…"
                className="w-full pl-8 pr-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {employees.map((user: any) => {
              const active = selectedUserId === user.id;
              return (
                <button
                  key={`user-${user.id}`}
                  onClick={() => setSelectedUserId(user.id)}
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
                      {user.fullName}
                    </div>
                    <div
                      className={`text-xs flex items-center gap-1 mt-0.5 truncate ${
                        active ? "text-blue-100" : "text-slate-400"
                      }`}
                    >
                      <Mail size={10} className="shrink-0" /> {user.email}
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
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <ShieldCheck size={18} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Permission audit
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Active policy enforcement for the selected user
                </p>
              </div>
            </div>
            {selectedUser && (
              <div className="text-right hidden md:block">
                <p className="text-[11px] font-medium text-slate-400">User ID</p>
                <p className="text-xs font-mono font-semibold text-slate-700">
                  #{String(selectedUser.id).padStart(4, "0")}
                </p>
              </div>
            )}
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {!selectedUserId ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 border border-dashed border-slate-200 rounded-xl bg-slate-50/50 py-16">
                <Fingerprint size={32} className="mb-3 text-slate-300" />
                <p className="text-sm font-medium text-slate-500">
                  Select a user to audit
                </p>
              </div>
            ) : (
              <div
                key={`audit-container-${selectedUserId}`}
                className="space-y-4"
              >
                <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-semibold uppercase shrink-0">
                    {selectedUser?.fullName?.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 leading-tight">
                      {selectedUser?.fullName}
                    </p>
                    <p className="text-xs font-medium text-blue-600 mt-0.5">
                      Employee
                    </p>
                  </div>
                </div>

                {permLoading ? (
                  <Spinner />
                ) : permError ? (
                  <ErrorState />
                ) : Object.keys(groupedPermissions).length > 0 ? (
                  <div className="space-y-4">
                    {Object.keys(groupedPermissions).map((module) => (
                      <div
                        key={`module-${module}`}
                        className="border border-slate-200 rounded-xl overflow-hidden"
                      >
                        <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                          <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                            {module}
                          </h4>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                            {groupedPermissions[module].length} key
                            {groupedPermissions[module].length === 1 ? "" : "s"}
                          </span>
                        </div>
                        <div className="p-3 grid grid-cols-1 md:grid-cols-2 gap-2">
                          {groupedPermissions[module].map((perm: any) => (
                            <div
                              key={`perm-${perm.id}`}
                              className="px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-600 flex items-center gap-2"
                            >
                              <Lock
                                size={11}
                                className="text-slate-300 shrink-0"
                              />
                              {perm.key}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-12 text-center border border-dashed border-slate-200 rounded-xl">
                    <p className="text-sm font-medium text-slate-500">
                      No permissions assigned
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserPermissionViewer;
