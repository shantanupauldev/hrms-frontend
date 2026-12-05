import { Cake, CalendarDays, MapPin } from "lucide-react";
import Spinner from "@/components/ui/Spinner";
import { useUpcomingBirthday } from "@/hooks/useBirthday";

const UpcomingBirthdayWidget = () => {
  const { data, isLoading, error } = useUpcomingBirthday();

  if (isLoading)
    return (
      <div className="bg-white border border-slate-200 rounded-xl h-full min-h-[28rem] flex items-center justify-center">
        <Spinner size="md" />
      </div>
    );

  if (error || !data?.length)
    return (
      <div className="bg-white border border-slate-200 rounded-xl h-full min-h-[18rem] flex flex-col items-center justify-center p-6 text-center">
        <div className="p-3 bg-slate-50 rounded-lg text-slate-300 mb-2">
          <Cake size={24} />
        </div>
        <p className="text-sm text-slate-400">No upcoming birthdays</p>
      </div>
    );

  const displayedBirthdays = data.slice(0, 2);

  return (
    <div className="bg-white border border-slate-200 rounded-xl flex flex-col h-full overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3">
        <div className="p-2 bg-indigo-600 rounded-lg text-white">
          <Cake size={18} />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Birthday Calendar
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">Next 2 celebrations</p>
        </div>
      </div>

      <div className="flex-1 p-5 space-y-3">
        {displayedBirthdays.map((person: any, idx: number) => (
          <div
            key={idx}
            className="group relative overflow-hidden rounded-lg border border-slate-200 bg-white p-4 transition hover:border-indigo-200 hover:bg-slate-50/40"
          >
            <div className="absolute top-0 right-0 px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded-bl-lg">
              <p className="text-[10px] font-semibold">
                In {person.daysToGo} days
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-col">
                <h4 className="text-sm font-semibold text-slate-900 leading-tight">
                  {person.name}
                </h4>
                <div className="flex items-center gap-1.5 mt-1 text-slate-400">
                  <MapPin size={11} />
                  <p className="text-[11px] leading-none">
                    {person.designation || "Team Member"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 py-1.5 border-y border-slate-100">
                <CalendarDays size={12} className="text-indigo-500" />
                <span className="text-xs font-medium text-slate-700">
                  {person.birthday?.day} {person.birthday?.month}
                </span>
              </div>

              {person.message && (
                <p className="text-xs text-slate-500 italic leading-relaxed pl-3 border-l-2 border-indigo-100">
                  "{person.message}"
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="px-5 py-3 bg-slate-50/60 border-t border-slate-100 flex justify-between items-center">
        <p className="text-[11px] font-medium text-slate-400">
          Showing 2 of {data.length}
        </p>
      </div>
    </div>
  );
};

export default UpcomingBirthdayWidget;
