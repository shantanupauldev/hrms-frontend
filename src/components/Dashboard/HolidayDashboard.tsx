import dayjs from "dayjs";
import { FiCalendar, FiArrowRight } from "react-icons/fi";
import { MdCelebration } from "react-icons/md";
import { useHolidayCalendar } from "@/hooks/useHolidayCalendar";

type Holiday = {
    date: string;
    title: string;
    type: string;
};

const HolidayDashboard = () => {
    const today = dayjs();
    const year = today.year();

    const { data: holidays = [] } = useHolidayCalendar(year) as {
        data: Holiday[];
    };

    const next14Days = Array.from({ length: 14 }, (_, i) => today.add(i, "day"));

    const getHoliday = (date: dayjs.Dayjs) => {
        return holidays.find(
            (h) => dayjs(h.date).format("YYYY-MM-DD") === date.format("YYYY-MM-DD")
        );
    };

    return (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">

            <div className="px-5 py-4 border-b border-slate-100 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-600 rounded-lg text-white">
                        <FiCalendar size={18} />
                    </div>
                    <div>
                        <h2 className="text-sm font-semibold text-slate-900">
                            Upcoming Schedule
                        </h2>
                    </div>
                </div>

                <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-lg text-[11px] font-medium text-slate-500">
                    {today.format("MMM DD")} <FiArrowRight className="text-slate-300" /> {today.add(13, "day").format("MMM DD")}
                </div>
            </div>

            <div className="p-5 overflow-x-auto custom-scrollbar bg-white">
                <div className="flex gap-2 min-w-max">
                    {next14Days.map((date) => {
                        const holiday = getHoliday(date);
                        const isToday = date.isSame(today, "day");
                        const isWeekend = date.day() === 0 || date.day() === 6;

                        return (
                            <div
                                key={date.format("YYYY-MM-DD")}
                                className={`
                                    relative w-28 p-3 rounded-lg border transition-all duration-200
                                    flex flex-col gap-1 h-32
                                    ${holiday
                                        ? "bg-rose-50/40 border-rose-200 border-t-2 border-t-rose-500"
                                        : isToday
                                            ? "bg-blue-50/40 border-blue-200 border-t-2 border-t-blue-500"
                                            : "bg-white border-slate-200 hover:border-slate-300"
                                    }
                                `}
                            >
                                <div className="flex justify-between items-start">
                                    <span className={`text-[10px] font-bold uppercase tracking-wider ${isToday ? "text-blue-600" : "text-slate-400"}`}>
                                        {date.format("ddd")}
                                    </span>
                                    {isToday && (
                                        <span className="text-[9px] font-black text-blue-600 uppercase tracking-tighter">
                                            Now
                                        </span>
                                    )}
                                </div>
                                
                                <span className={`text-sm font-bold ${isToday ? "text-blue-700" : "text-slate-800"}`}>
                                    {date.format("DD MMM")}
                                </span>

                                <div className="mt-auto pt-2 border-t border-slate-50">
                                    {holiday ? (
                                        <div className="flex flex-col">
                                            <div className="flex items-center gap-1 text-rose-600">
                                                <MdCelebration size={12} />
                                                <span className="text-[10px] font-bold uppercase">Holiday</span>
                                            </div>
                                            <span className="text-[10px] text-rose-800 font-medium leading-tight line-clamp-2 mt-0.5">
                                                {holiday.title}
                                            </span>
                                        </div>
                                    ) : (
                                        <span className={`text-[10px] font-bold uppercase tracking-tighter ${isWeekend ? "text-amber-600" : "text-slate-300"}`}>
                                            {isWeekend ? "Weekend" : "Business"}
                                        </span>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default HolidayDashboard;