import React, { useState } from "react";
import { useCreateRole } from "@/hooks/useRole";
import Spinner from "../ui/Spinner";
import CreatePermission from "./CreatePermission";
import { ShieldPlus, PlusCircle } from "lucide-react";

const CreateRole = () => {
  const { mutate, isPending } = useCreateRole();

  const [form, setForm] = useState({
    name: "",
    description: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate(form, {
      onSuccess: () => {
        setForm({ name: "", description: "" });
      },
    });
  };

  const inputCls =
    "w-full h-10 px-3 rounded-lg border border-slate-300 text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 placeholder:text-slate-400";

  return (
    <div className="space-y-4">
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <ShieldPlus size={18} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Create a role
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Define a new access tier for the RBAC engine
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-600">
                Role name
              </label>
              <input
                value={form.name}
                onChange={(e) =>
                  setForm((p) => ({ ...p, name: e.target.value }))
                }
                className={inputCls}
                placeholder="e.g. REGIONAL_MANAGER"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-600">
                Description
              </label>
              <input
                value={form.description}
                onChange={(e) =>
                  setForm((p) => ({ ...p, description: e.target.value }))
                }
                className={inputCls}
                placeholder="Describe the access this role grants"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex justify-end">
            <button
              disabled={isPending}
              className="inline-flex items-center gap-2 px-4 h-10 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition disabled:opacity-50 cursor-pointer"
            >
              {isPending ? (
                <>
                  <Spinner size="sm" /> Saving…
                </>
              ) : (
                <>
                  <PlusCircle size={16} /> Create role
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      <CreatePermission />
    </div>
  );
};

export default CreateRole;
