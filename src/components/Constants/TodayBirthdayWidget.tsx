import { Cake, Quote } from "lucide-react";
import { useTodayBirthday } from "@/hooks/useBirthday";
import Spinner from "@/components/ui/Spinner";
import { DAILY_WITS, iconMap } from "./birthdayWits";

const TodayBirthdayWidget = () => {
  const { data, isLoading } = useTodayBirthday();
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);

  const witIndex = dayOfYear % DAILY_WITS.length;
  const dailyMessage = DAILY_WITS[witIndex];

  const activeIcon = iconMap[dailyMessage.iconKey] || iconMap["coffee"];

  if (isLoading)
    return (
      <div className="bg-white border border-slate-200 rounded-xl h-32 flex items-center justify-center">
        <Spinner size="sm" />
      </div>
    );

  const hasBirthdays = data && data.length > 0;

  return (
    <div
      className={`bg-white border rounded-xl flex flex-col overflow-hidden ${
        hasBirthdays ? "border-pink-200" : "border-slate-200"
      }`}
    >
      <div
        className={`px-5 py-4 border-b flex items-center gap-3 ${
          hasBirthdays ? "border-pink-100" : "border-slate-100"
        }`}
      >
        <div
          className={`p-2 rounded-lg text-white ${
            hasBirthdays ? "bg-pink-600" : "bg-slate-800"
          }`}
        >
          {hasBirthdays ? <Cake size={18} /> : activeIcon}
        </div>
        <div>
          <h3
            className={`text-sm font-semibold ${
              hasBirthdays ? "text-pink-900" : "text-slate-900"
            }`}
          >
            {hasBirthdays ? "Celebrations" : dailyMessage.title}
          </h3>
          <p
            className={`text-xs ${
              hasBirthdays ? "text-pink-500" : "text-slate-400"
            }`}
          >
            {hasBirthdays ? "Happening today" : "Daily digest"}
          </p>
        </div>
      </div>

      <div className="p-5">
        {hasBirthdays ? (
          <div className="space-y-3">
            {data.map((person: any, idx: number) => (
              <div
                key={idx}
                className="relative overflow-hidden rounded-lg border border-slate-200 bg-white p-4"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-pink-500" />
                <h4 className="text-sm font-semibold text-slate-800">
                  {person.name}
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">Happy birthday!</p>
                {person.message && (
                  <div className="mt-3 flex gap-2 p-3 bg-pink-50/60 border border-pink-100 rounded-lg">
                    <Quote size={12} className="text-pink-300 shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-600 italic leading-relaxed">
                      {person.message}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="py-1">
            <p className="text-xs text-slate-600 leading-relaxed">
              {dailyMessage.msg}
            </p>
            <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center">
              <span className="text-[10px] font-medium text-slate-300 uppercase tracking-wider">
                E2X Infotech
              </span>
              <div className="flex gap-1">
                <div className="w-1 h-1 rounded-full bg-slate-200" />
                <div className="w-1 h-1 rounded-full bg-slate-200" />
                <div className="w-1 h-1 rounded-full bg-slate-200" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodayBirthdayWidget;
