import { useState } from "react";
import Spinner from "../ui/Spinner";
import ErrorState from "../ui/ErrorState";
import { useRoles, useUpdateRole, useDeleteRole } from "@/hooks/useRole";
import { useForm } from "react-hook-form";
import { Shield, Pencil, Trash2, X, Search } from "lucide-react";

type RoleForm = {
  name: string;
  description: string;
};

const AllRole = () => {
  const { data, isLoading, isError } = useRoles();
  const { mutate: updateRole, isPending: updating } = useUpdateRole();
  const { mutate: deleteRole } = useDeleteRole();

  const [editingRole, setEditingRole] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const { register, handleSubmit, reset } = useForm<RoleForm>();

  const openEditor = (role: any) => {
    setEditingRole(role);
    reset({ name: role.name, description: role.description ?? "" });
  };

  const onSubmit = (values: RoleForm) => {
    updateRole(
      {
        roleId: editingRole.id,
        payload: { name: values.name, description: values.description },
      },
      { onSuccess: () => setEditingRole(null) },
    );
  };

  if (isLoading) return <Spinner />;
  if (isError) return <ErrorState />;

  const filteredRoles = data?.filter((role: any) =>
    role.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <Shield size={18} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Roles</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {data?.length ?? 0} role{data?.length === 1 ? "" : "s"} configured
            </p>
          </div>
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            size={13}
          />
          <input
            type="text"
            placeholder="Search roles…"
            className="w-full pl-8 pr-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 w-20">
                ID
              </th>
              <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Role
              </th>
              <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Description
              </th>
              <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-right">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {filteredRoles?.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="py-16 text-center text-sm font-medium text-slate-500"
                >
                  No roles found
                </td>
              </tr>
            ) : (
              filteredRoles?.map((role: any) => (
                <tr
                  key={role.id}
                  className="hover:bg-slate-50/80 transition-colors group"
                >
                  <td className="px-6 py-3 text-xs text-slate-400">
                    #{String(role.id).slice(-4)}
                  </td>
                  <td className="px-6 py-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100 text-[10px] font-semibold uppercase tracking-wide">
                      {role.name}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-sm text-slate-600 max-w-md">
                    {role.description || (
                      <span className="text-slate-300 italic">
                        No description
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex justify-end gap-1">
                      <button
                        onClick={() => openEditor(role)}
                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition cursor-pointer"
                        title="Edit role"
                        aria-label="Edit role"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm("Permanently delete this role?")) {
                            deleteRole(role.id);
                          }
                        }}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                        title="Delete role"
                        aria-label="Delete role"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {editingRole && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setEditingRole(null)}
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSubmit(onSubmit)}
            className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200"
          >
            <div className="px-5 py-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="text-sm font-semibold text-slate-900">Edit role</h3>
              <button
                type="button"
                onClick={() => setEditingRole(null)}
                aria-label="Close"
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-600">
                  Role name
                </label>
                <input
                  {...register("name", { required: true })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  placeholder="e.g. SYSTEM_ADMIN"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-600">
                  Description
                </label>
                <textarea
                  {...register("description")}
                  rows={4}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 placeholder:text-slate-400"
                  placeholder="Describe the access this role grants"
                />
              </div>
            </div>

            <div className="px-5 py-3 border-t border-slate-200 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingRole(null)}
                className="px-4 h-10 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={updating}
                className="px-5 h-10 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition cursor-pointer"
              >
                {updating ? "Saving…" : "Update"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AllRole;
