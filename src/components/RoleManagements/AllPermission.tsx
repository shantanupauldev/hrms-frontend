import { useState } from "react";
import Spinner from "../ui/Spinner";
import ErrorState from "../ui/ErrorState";
import {
  useGetPermission,
  useDeletePermission,
  useUpdatePermission,
} from "@/hooks/useRole";
import { Key, Search, Pencil, Trash2, Check, X } from "lucide-react";

const AllPermission = () => {
  const { data, isLoading, isError } = useGetPermission();
  const { mutate: deletePerm } = useDeletePermission();
  const { mutate: updatePerm } = useUpdatePermission();

  const [editing, setEditing] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [form, setForm] = useState({ key: "", module: "", description: "" });

  if (isLoading) return <Spinner />;
  if (isError) return <ErrorState />;

  const filteredData = data?.filter(
    (perm: any) =>
      perm.key.toLowerCase().includes(searchTerm.toLowerCase()) ||
      perm.module.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <Key size={18} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Permissions</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {data?.length ?? 0} access key{data?.length === 1 ? "" : "s"}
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
            placeholder="Search key or module…"
            className="w-full pl-8 pr-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 w-14">
                #
              </th>
              <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Key
              </th>
              <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Module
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
            {filteredData?.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="py-16 text-center text-sm font-medium text-slate-500"
                >
                  No permissions found
                </td>
              </tr>
            ) : (
              filteredData?.map((perm: any, index: number) => (
                <DesktopRow
                  key={perm.id}
                  perm={perm}
                  index={index}
                  editing={editing}
                  setEditing={setEditing}
                  form={form}
                  setForm={setForm}
                  updatePerm={updatePerm}
                  deletePerm={deletePerm}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="lg:hidden divide-y divide-slate-100">
        {filteredData?.length === 0 ? (
          <p className="py-16 text-center text-sm font-medium text-slate-500">
            No permissions found
          </p>
        ) : (
          filteredData?.map((perm: any) => (
            <div
              key={perm.id}
              className={`p-4 transition-colors ${
                editing?.id === perm.id ? "bg-blue-50/50" : "bg-white"
              }`}
            >
              {editing?.id === perm.id ? (
                <div className="space-y-3">
                  <MobileInput
                    label="Key"
                    value={form.key}
                    onChange={(v: any) => setForm((p) => ({ ...p, key: v }))}
                  />
                  <MobileInput
                    label="Module"
                    value={form.module}
                    onChange={(v: any) => setForm((p) => ({ ...p, module: v }))}
                  />
                  <MobileInput
                    label="Description"
                    value={form.description}
                    onChange={(v: any) =>
                      setForm((p) => ({ ...p, description: v }))
                    }
                  />
                  <div className="flex gap-2 pt-1">
                    <button
                      onClick={() =>
                        updatePerm(
                          { id: perm.id, payload: form },
                          { onSuccess: () => setEditing(null) },
                        )
                      }
                      className="flex-1 h-10 rounded-lg bg-blue-600 text-white text-sm font-semibold cursor-pointer hover:bg-blue-700 transition"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditing(null)}
                      className="flex-1 h-10 rounded-lg bg-slate-100 text-slate-600 text-sm font-medium cursor-pointer hover:bg-slate-200 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="flex justify-between items-start">
                    <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 border border-blue-100 text-[10px] font-semibold uppercase tracking-wide rounded-full">
                      {perm.key}
                    </span>
                    <div className="flex gap-1">
                      <button
                        onClick={() => {
                          setEditing(perm);
                          setForm({
                            key: perm.key,
                            module: perm.module,
                            description: perm.description,
                          });
                        }}
                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition cursor-pointer"
                        aria-label="Edit permission"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm("Delete this permission?"))
                            deletePerm(perm.id);
                        }}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                        aria-label="Delete permission"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                  <div className="text-xs font-medium text-slate-500">
                    {perm.module}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {perm.description}
                  </p>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const MobileInput = ({ label, value, onChange }: any) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-medium text-slate-600">{label}</label>
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
    />
  </div>
);

const DesktopRow = ({
  perm,
  index,
  editing,
  setEditing,
  form,
  setForm,
  updatePerm,
  deletePerm,
}: any) => {
  const isEditing = editing?.id === perm.id;
  const cellInput =
    "w-full h-9 px-2.5 rounded-lg border border-slate-300 text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";
  return (
    <tr
      className={`transition-colors group ${
        isEditing ? "bg-blue-50/50" : "hover:bg-slate-50/80"
      }`}
    >
      <td className="px-6 py-3 text-xs text-slate-400">
        {String(index + 1).padStart(2, "0")}
      </td>
      <td className="px-6 py-3">
        {isEditing ? (
          <input
            value={form.key}
            onChange={(e) =>
              setForm((p: any) => ({ ...p, key: e.target.value }))
            }
            className={cellInput}
          />
        ) : (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100 text-[10px] font-semibold uppercase tracking-wide">
            <Key size={10} /> {perm.key}
          </span>
        )}
      </td>
      <td className="px-6 py-3">
        {isEditing ? (
          <input
            value={form.module}
            onChange={(e) =>
              setForm((p: any) => ({ ...p, module: e.target.value }))
            }
            className={cellInput}
          />
        ) : (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 text-[10px] font-semibold uppercase tracking-wide">
            {perm.module}
          </span>
        )}
      </td>
      <td className="px-6 py-3 text-sm text-slate-600 max-w-xs">
        {isEditing ? (
          <input
            value={form.description}
            onChange={(e) =>
              setForm((p: any) => ({ ...p, description: e.target.value }))
            }
            className={cellInput}
          />
        ) : (
          <span className="truncate block">{perm.description}</span>
        )}
      </td>
      <td className="px-6 py-3">
        {isEditing ? (
          <div className="flex justify-end gap-1">
            <button
              onClick={() =>
                updatePerm(
                  { id: perm.id, payload: form },
                  { onSuccess: () => setEditing(null) },
                )
              }
              className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition cursor-pointer"
              aria-label="Save"
            >
              <Check size={16} />
            </button>
            <button
              onClick={() => setEditing(null)}
              className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition cursor-pointer"
              aria-label="Cancel"
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => {
                setEditing(perm);
                setForm({
                  key: perm.key,
                  module: perm.module,
                  description: perm.description,
                });
              }}
              className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition cursor-pointer"
              aria-label="Edit permission"
            >
              <Pencil size={16} />
            </button>
            <button
              onClick={() => {
                if (confirm("Delete this permission?")) deletePerm(perm.id);
              }}
              className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
              aria-label="Delete permission"
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </td>
    </tr>
  );
};

export default AllPermission;
