import { useState } from "react";
import Spinner from "../ui/Spinner";
import { useHolidayList } from "@/hooks/useHolidays";
import { useDeleteHoliday } from "@/hooks/useClientHooks";
import EditHoliday from "./EditHoliday";
import { useAuthStore } from "../store/auth.store";
import { hasRole, Role } from "@/utils/roleAccess";
import { Calendar, Trash2, Edit3, Info } from "lucide-react";

const HolidayList = () => {
  const currentYear = new Date().getFullYear();
  const [editingHoliday, setEditingHoliday] = useState<any | null>(null);
  const [year, setYear] = useState(currentYear);

  const { data, isLoading, isError } = useHolidayList(year);
  const { mutate: deleteHoliday, isPending } = useDeleteHoliday(year);

  const yearOptions = Array.from({ length: 3 }, (_, i) => currentYear - i);

  const holidayTypeStyles: Record<string, string> = {
    H: "bg-emerald-50 text-emerald-600 border-emerald-100",
    O: "bg-sky-50 text-sky-600 border-sky-100",
  };
  const holidayTypeLabel: Record<string, string> = {
    H: "Holiday",
    O: "Optional",
  };

  const storedRoles = useAuthStore((s) => s.user?.roles);
  const roles: Role[] = (storedRoles as Role[]) ?? [];
  const canManageAccess = hasRole(roles, ["SUPER_ADMIN", "ADMIN", "HR"]);

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  if (isLoading) return <Spinner />;

  if (isError || !Array.isArray(data)) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl py-16 text-center">
        <Info className="mx-auto text-rose-500 mb-2" size={28} />
        <p className="text-sm font-medium text-slate-600">
          Unable to load holiday calendar
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <Calendar size={18} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Holiday calendar
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {data.length} holiday{data.length === 1 ? "" : "s"} for {year}
            </p>
          </div>
        </div>

        <select
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          className="w-full md:w-44 px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
        >
          {yearOptions.map((y) => (
            <option key={y} value={y}>
              {y} calendar
            </option>
          ))}
        </select>
      </div>

      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              {["Date", "Day", "Holiday name", "Type"].map((h) => (
                <th
                  key={h}
                  className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400"
                >
                  {h}
                </th>
              ))}
              {canManageAccess && (
                <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-right">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((holiday: any) => (
              <tr
                key={holiday.id}
                className="hover:bg-slate-50/80 transition-colors"
              >
                <td className="px-6 py-3">
                  <div className="flex items-center gap-2.5">
                    <Calendar size={15} className="text-blue-500" />
                    <span className="text-sm font-medium text-slate-800">
                      {formatDate(holiday.date)}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-3 text-sm text-slate-600">
                  {holiday.day}
                </td>
                <td className="px-6 py-3 text-sm font-medium text-slate-700">
                  {holiday.name}
                </td>
                <td className="px-6 py-3">
                  <span
                    className={`px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide rounded-full border ${
                      holidayTypeStyles[holiday.type] ||
                      "bg-slate-100 text-slate-500 border-slate-200"
                    }`}
                  >
                    {holidayTypeLabel[holiday.type] || holiday.type}
                  </span>
                </td>
                {canManageAccess && (
                  <td className="px-6 py-3 text-right">
                    <div className="flex justify-end gap-1">
                      <button
                        onClick={() => setEditingHoliday(holiday)}
                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition cursor-pointer"
                        aria-label="Edit holiday"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button
                        onClick={() =>
                          confirm("Delete this holiday?") &&
                          deleteHoliday(holiday.id)
                        }
                        disabled={isPending}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition disabled:opacity-30 cursor-pointer"
                        aria-label="Delete holiday"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="lg:hidden p-4 space-y-4">
        {data.map((holiday: any) => (
          <div
            key={holiday.id}
            className="bg-white border border-slate-200 rounded-xl p-4"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex flex-col">
                <span className="text-xs font-medium text-slate-400">
                  {holiday.day}
                </span>
                <span className="text-sm font-semibold text-slate-800">
                  {formatDate(holiday.date)}
                </span>
              </div>
              <span
                className={`px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide rounded-full border ${
                  holidayTypeStyles[holiday.type] ||
                  "bg-slate-100 text-slate-500 border-slate-200"
                }`}
              >
                {holidayTypeLabel[holiday.type] || holiday.type}
              </span>
            </div>

            <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border border-slate-100">
              <span className="text-sm font-medium text-slate-700">
                {holiday.name}
              </span>
              {canManageAccess && (
                <div className="flex gap-1">
                  <button
                    onClick={() => setEditingHoliday(holiday)}
                    className="p-2 bg-white border border-slate-200 rounded-lg text-blue-600 cursor-pointer"
                    aria-label="Edit holiday"
                  >
                    <Edit3 size={15} />
                  </button>
                  <button
                    onClick={() => deleteHoliday(holiday.id)}
                    className="p-2 bg-white border border-slate-200 rounded-lg text-rose-500 cursor-pointer"
                    aria-label="Delete holiday"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="px-6 py-3 bg-slate-50/60 border-t border-slate-200">
        <p className="text-xs text-slate-500">
          Total holidays for {year}:{" "}
          <span className="font-semibold text-slate-800">{data.length}</span>
        </p>
      </div>

      {editingHoliday && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4"
          onClick={() => setEditingHoliday(null)}
        >
          <div className="w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
            <EditHoliday
              holiday={editingHoliday}
              year={year}
              onClose={() => setEditingHoliday(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default HolidayList;
