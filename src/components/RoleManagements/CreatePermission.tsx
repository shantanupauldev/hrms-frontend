import React, { useState } from "react";
import { useCreatePermission } from "@/hooks/useRole";
import Spinner from "../ui/Spinner";
import { Key, PlusCircle } from "lucide-react";

const CreatePermission = () => {
  const { mutate, isPending } = useCreatePermission();

  const [form, setForm] = useState({
    key: "",
    module: "",
    description: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate(form, {
      onSuccess: () => {
        setForm({ key: "", module: "", description: "" });
      },
    });
  };

  const inputCls =
    "w-full h-10 px-3 rounded-lg border border-slate-300 text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 placeholder:text-slate-400";

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-3">
        <div className="h-9 w-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
          <Key size={18} />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Register a permission
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Add a granular access key for the policy engine
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Permission key
            </label>
            <input
              value={form.key}
              onChange={(e) => setForm((p) => ({ ...p, key: e.target.value }))}
              placeholder="e.g. USER_PROVISION"
              className={inputCls}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">Module</label>
            <input
              value={form.module}
              onChange={(e) =>
                setForm((p) => ({ ...p, module: e.target.value }))
              }
              placeholder="e.g. AUTH_SERVICE"
              className={inputCls}
            />
          </div>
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
            placeholder="Briefly explain what this permission allows"
            className={inputCls}
          />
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
                <PlusCircle size={16} /> Register permission
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePermission;
