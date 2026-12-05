import { useState } from "react";
import { Clock, Pencil, Plus, ShieldCheck, Trash2, X, Check } from "lucide-react";
import Spinner from "@/components/ui/Spinner";
import {
  useShifts,
  useCreateShift,
  useUpdateShift,
  useDeleteShift,
} from "@/hooks/useShifts";
import type { Shift, ShiftInput } from "@/serverActions/shiftAction";

const minutesToTime = (minutes: number) => {
  const h = Math.floor(minutes / 60)
    .toString()
    .padStart(2, "0");
  const m = (minutes % 60).toString().padStart(2, "0");
  return `${h}:${m}`;
};

const timeToMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

const emptyForm = {
  name: "",
  clockInStart: "09:00",
  punctualIn: "09:45",
  halfDayCutoff: "13:00",
  punctualOut: "19:00",
  isDefault: false,
};

type FormState = typeof emptyForm;

const inputCls =
  "w-full h-10 px-3 rounded-lg border border-slate-300 text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";
const cellInputCls =
  "w-full h-9 px-2.5 rounded-lg border border-slate-300 text-xs text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";
const labelCls = "block text-xs font-medium text-slate-600 mb-1.5";

const ShiftManagement = () => {
  const { data: shifts, isLoading } = useShifts();
  const { mutate: createShift, isPending: isCreating } = useCreateShift();
  const { mutate: updateShift, isPending: isUpdating } = useUpdateShift();
  const { mutate: deleteShift, isPending: isDeleting } = useDeleteShift();

  const [form, setForm] = useState<FormState>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<FormState>(emptyForm);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  const toInput = (form: FormState): ShiftInput => ({
    name: form.name.trim(),
    clockInStart: timeToMinutes(form.clockInStart),
    punctualIn: timeToMinutes(form.punctualIn),
    halfDayCutoff: timeToMinutes(form.halfDayCutoff),
    punctualOut: timeToMinutes(form.punctualOut),
    isDefault: form.isDefault,
  });

  const handleCreate = () => {
    if (!form.name.trim()) return;
    createShift(toInput(form), { onSuccess: () => setForm(emptyForm) });
  };

  const startEdit = (shift: Shift) => {
    setEditingId(shift.id);
    setEditForm({
      name: shift.name,
      clockInStart: minutesToTime(shift.clockInStart),
      punctualIn: minutesToTime(shift.punctualIn),
      halfDayCutoff: minutesToTime(shift.halfDayCutoff),
      punctualOut: minutesToTime(shift.punctualOut),
      isDefault: shift.isDefault,
    });
  };

  const saveEdit = (id: number) => {
    updateShift(
      { id, data: toInput(editForm) },
      { onSuccess: () => setEditingId(null) },
    );
  };

  if (isLoading) return <Spinner />;

  return (
    <div className="space-y-4">
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <Clock size={18} />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Create shift</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Set the clock-in window, punctuality cutoffs, and half-day
              threshold
            </p>
          </div>
        </div>

        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          <div className="lg:col-span-2">
            <label className={labelCls}>Shift name</label>
            <input
              type="text"
              placeholder="e.g. Night shift"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Clock-in start</label>
            <input
              type="time"
              value={form.clockInStart}
              onChange={(e) =>
                setForm((p) => ({ ...p, clockInStart: e.target.value }))
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Punctual by</label>
            <input
              type="time"
              value={form.punctualIn}
              onChange={(e) =>
                setForm((p) => ({ ...p, punctualIn: e.target.value }))
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Half-day cutoff</label>
            <input
              type="time"
              value={form.halfDayCutoff}
              onChange={(e) =>
                setForm((p) => ({ ...p, halfDayCutoff: e.target.value }))
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Punctual clock-out</label>
            <input
              type="time"
              value={form.punctualOut}
              onChange={(e) =>
                setForm((p) => ({ ...p, punctualOut: e.target.value }))
              }
              className={inputCls}
            />
          </div>

          <div className="lg:col-span-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isDefault}
                onChange={(e) =>
                  setForm((p) => ({ ...p, isDefault: e.target.checked }))
                }
                className="w-4 h-4 rounded border-slate-300 accent-blue-600"
              />
              <span className="text-xs font-medium text-slate-600">
                Make this the default shift for unassigned employees
              </span>
            </label>
            <button
              onClick={handleCreate}
              disabled={isCreating || !form.name.trim()}
              className="inline-flex items-center gap-2 px-4 h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold disabled:opacity-50 cursor-pointer transition"
            >
              <Plus size={15} />
              {isCreating ? "Creating…" : "Create shift"}
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-900">
            All shifts ({shifts?.length ?? 0})
          </h3>
        </div>

        {!shifts?.length ? (
          <div className="py-16 text-center text-sm font-medium text-slate-500">
            No shifts created yet
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  {[
                    "Name",
                    "Clock-in start",
                    "Punctual by",
                    "Half-day cutoff",
                    "Punctual out",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 first:pl-6"
                    >
                      {h}
                    </th>
                  ))}
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-center">
                    Default
                  </th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-right pr-6">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {shifts.map((shift) => {
                  const isEditing = editingId === shift.id;
                  return (
                    <tr
                      key={shift.id}
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      {isEditing ? (
                        <>
                          <td className="px-4 py-3 pl-6">
                            <input
                              type="text"
                              value={editForm.name}
                              onChange={(e) =>
                                setEditForm((p) => ({
                                  ...p,
                                  name: e.target.value,
                                }))
                              }
                              className={cellInputCls}
                            />
                          </td>
                          {(
                            [
                              "clockInStart",
                              "punctualIn",
                              "halfDayCutoff",
                              "punctualOut",
                            ] as const
                          ).map((key) => (
                            <td key={key} className="px-4 py-3">
                              <input
                                type="time"
                                value={editForm[key]}
                                onChange={(e) =>
                                  setEditForm((p) => ({
                                    ...p,
                                    [key]: e.target.value,
                                  }))
                                }
                                className={cellInputCls}
                              />
                            </td>
                          ))}
                          <td className="px-4 py-3 text-center">
                            <input
                              type="checkbox"
                              checked={editForm.isDefault}
                              onChange={(e) =>
                                setEditForm((p) => ({
                                  ...p,
                                  isDefault: e.target.checked,
                                }))
                              }
                              className="w-4 h-4 rounded border-slate-300 accent-blue-600"
                            />
                          </td>
                          <td className="px-4 py-3 pr-6">
                            <div className="flex items-center justify-end gap-1">
                              <button
                                onClick={() => saveEdit(shift.id)}
                                disabled={isUpdating}
                                className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition cursor-pointer disabled:opacity-50"
                                aria-label="Save"
                              >
                                <Check size={16} />
                              </button>
                              <button
                                onClick={() => setEditingId(null)}
                                className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition cursor-pointer"
                                aria-label="Cancel"
                              >
                                <X size={16} />
                              </button>
                            </div>
                          </td>
                        </>
                      ) : (
                        <>
                          <td className="px-4 py-3 pl-6 font-semibold text-slate-800 text-sm whitespace-nowrap">
                            {shift.name}
                          </td>
                          <td className="px-4 py-3 font-mono text-xs text-slate-600">
                            {minutesToTime(shift.clockInStart)}
                          </td>
                          <td className="px-4 py-3 font-mono text-xs text-slate-600">
                            {minutesToTime(shift.punctualIn)}
                          </td>
                          <td className="px-4 py-3 font-mono text-xs text-slate-600">
                            {minutesToTime(shift.halfDayCutoff)}
                          </td>
                          <td className="px-4 py-3 font-mono text-xs text-slate-600">
                            {minutesToTime(shift.punctualOut)}
                          </td>
                          <td className="px-4 py-3 text-center">
                            {shift.isDefault && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">
                                <ShieldCheck size={11} /> Default
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 pr-6">
                            <div className="flex items-center justify-end gap-1">
                              <button
                                onClick={() => startEdit(shift)}
                                className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition cursor-pointer"
                                aria-label="Edit shift"
                              >
                                <Pencil size={15} />
                              </button>
                              {confirmDeleteId === shift.id ? (
                                <div className="flex items-center gap-1.5 bg-rose-50 px-2 py-1 rounded-lg border border-rose-100">
                                  <button
                                    onClick={() =>
                                      deleteShift(shift.id, {
                                        onSuccess: () =>
                                          setConfirmDeleteId(null),
                                      })
                                    }
                                    disabled={isDeleting}
                                    className="text-[10px] font-semibold text-rose-600 hover:text-rose-700 uppercase tracking-wide cursor-pointer disabled:opacity-50"
                                  >
                                    Confirm
                                  </button>
                                  <button
                                    onClick={() => setConfirmDeleteId(null)}
                                    className="text-slate-400 hover:text-slate-600 cursor-pointer"
                                    aria-label="Cancel"
                                  >
                                    <X size={11} />
                                  </button>
                                </div>
                              ) : (
                                <button
                                  onClick={() => setConfirmDeleteId(shift.id)}
                                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                                  aria-label="Delete shift"
                                >
                                  <Trash2 size={15} />
                                </button>
                              )}
                            </div>
                          </td>
                        </>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShiftManagement;
