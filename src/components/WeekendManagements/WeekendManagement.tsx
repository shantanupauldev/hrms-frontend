import { useEffect, useState } from "react";
import { CalendarDays, Check } from "lucide-react";
import Spinner from "@/components/ui/Spinner";
import { useSetWeekends, useWeekends } from "@/hooks/useWeekend";

const WEEK_DAYS = [
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
];

const WeekendManagement = () => {
  const { data, isLoading } = useWeekends();
  const { mutate, isPending: isSaving } = useSetWeekends();
  const [selectedDays, setSelectedDays] = useState<string[]>([]);

  useEffect(() => {
    if (data?.length) {
      setSelectedDays(data.map((item: any) => item.day));
    }
  }, [data]);

  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day],
    );
  };

  const handleSave = () => mutate({ days: selectedDays });

  if (isLoading) return <Spinner />;

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex items-center gap-2.5">
        <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
          <CalendarDays size={18} />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Weekend management
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure weekly off-days for attendance and payroll
          </p>
        </div>
      </div>

      <div className="p-4 space-y-5">
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
          <p className="text-xs font-medium text-slate-500 mb-2">
            Active weekends
          </p>
          {selectedDays.length ? (
            <div className="flex flex-wrap gap-2">
              {selectedDays.map((day) => (
                <span
                  key={day}
                  className="px-2.5 py-0.5 bg-blue-600 text-white rounded-full text-[10px] font-semibold uppercase tracking-wide"
                >
                  {day}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400">No weekends selected</p>
          )}
        </div>

        <div>
          <p className="text-xs font-medium text-slate-600 mb-3">
            Select weekend days
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2.5">
            {WEEK_DAYS.map((day) => {
              const active = selectedDays.includes(day);
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleDay(day)}
                  className={`p-3 rounded-lg border transition cursor-pointer flex flex-col items-center justify-center gap-2 ${
                    active
                      ? "bg-blue-600 border-blue-600 text-white"
                      : "bg-white border-slate-200 text-slate-500 hover:border-blue-300 hover:bg-blue-50/40"
                  }`}
                >
                  <span
                    className={`h-5 w-5 rounded-full flex items-center justify-center ${
                      active ? "bg-white/20" : "bg-slate-100"
                    }`}
                  >
                    {active && <Check size={13} />}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wide">
                    {day.slice(0, 3)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-3">
          <span className="text-xs text-slate-400">
            {selectedDays.length} day{selectedDays.length === 1 ? "" : "s"}{" "}
            selected
          </span>
          <button
            type="button"
            disabled={isSaving || !selectedDays.length}
            onClick={handleSave}
            className="w-full md:w-auto px-5 h-10 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition cursor-pointer"
          >
            {isSaving ? "Saving…" : "Save weekends"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default WeekendManagement;
