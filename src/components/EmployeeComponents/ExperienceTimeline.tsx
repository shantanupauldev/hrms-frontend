import { useMemo } from "react";
import { computeTenure, formatTenure } from "@/Utility/computeTenure";
import Spinner from "../ui/Spinner";
import ErrorState from "../ui/ErrorState";

interface ExperienceTimelineProps {
  employees: any[];
  isLoading: boolean;
  isError: boolean;
}

const monthLabel = (d: Date) => d.toLocaleDateString("en-IN", { month: "short", year: "numeric" });

const ExperienceTimeline = ({ employees, isLoading, isError }: ExperienceTimelineProps) => {
  const rows = useMemo(() => {
    const now = new Date();
    return employees
      .filter((emp) => emp.dateOfJoining)
      .map((emp) => {
        const start = new Date(emp.dateOfJoining);
        const isRelieved = emp.employmentStatus !== "Active" && !!emp.relievingDate;
        const end = isRelieved ? new Date(emp.relievingDate) : now;
        return { emp, start, end, isRelieved };
      })
      .filter((r) => !Number.isNaN(r.start.getTime()) && !Number.isNaN(r.end.getTime()));
  }, [employees]);

  const scale = useMemo(() => {
    const now = new Date();
    if (rows.length === 0) return null;

    const minStart = new Date(Math.min(...rows.map((r) => r.start.getTime())));
    const maxEnd = new Date(Math.max(now.getTime(), ...rows.map((r) => r.end.getTime())));

    // pad both ends a little for breathing room
    const span = maxEnd.getTime() - minStart.getTime() || 1;
    const pad = span * 0.03;
    const min = new Date(minStart.getTime() - pad);
    const max = new Date(maxEnd.getTime() + pad);
    const total = max.getTime() - min.getTime() || 1;

    const pct = (d: Date) => ((d.getTime() - min.getTime()) / total) * 100;

    const tickCount = 6;
    const ticks = Array.from({ length: tickCount + 1 }, (_, i) => {
      const t = new Date(min.getTime() + (total * i) / tickCount);
      return { date: t, left: pct(t) };
    });

    return { pct, ticks, todayLeft: pct(now) };
  }, [rows]);

  if (isLoading) {
    return (
      <div className="py-16">
        <Spinner />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="py-16">
        <ErrorState />
      </div>
    );
  }

  if (rows.length === 0 || !scale) {
    return (
      <div className="py-16 text-center text-sm font-bold text-slate-400">
        No employees found
      </div>
    );
  }

  return (
    <div className="p-3 sm:p-4 md:p-5">
      <div className="flex gap-2 sm:gap-4">
        <div className="w-24 sm:w-40 md:w-48 lg:w-56 shrink-0">
          <div className="h-10 flex items-end pb-2">
            <span className="text-[10px] sm:text-xs font-bold uppercase text-slate-400 tracking-wider">
              Employee
            </span>
          </div>
          {rows.map(({ emp }) => (
            <div key={emp.id} className="h-11 flex items-center border-t border-slate-50">
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-bold text-slate-800 truncate">
                  {emp.user?.fullName}
                </div>
                <div className="hidden sm:block text-[11px] text-slate-400 font-mono truncate">
                  {emp.employeeCode} · {emp.department || "General"}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex-1 min-w-0 overflow-x-auto">
          <div className="min-w-[420px] sm:min-w-[560px]">
            <div className="relative h-10">
              {scale.ticks.map((t, i) => (
                <span
                  key={i}
                  style={{ left: `${t.left}%` }}
                  className="absolute bottom-2 -translate-x-1/2 text-[10px] font-semibold text-slate-400 whitespace-nowrap"
                >
                  {monthLabel(t.date)}
                </span>
              ))}
            </div>

            {rows.map(({ emp, start, end, isRelieved }) => {
              const left = scale.pct(start);
              const width = Math.max(scale.pct(end) - left, 0.6);
              const tenure = computeTenure(start, isRelieved ? end : undefined);
              const label = `${emp.user?.fullName} — ${formatTenure(tenure)} (${start.toLocaleDateString(
                "en-IN",
                { day: "2-digit", month: "short", year: "numeric" },
              )} → ${isRelieved ? end.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "today"})`;

              return (
                <div
                  key={emp.id}
                  className="relative h-11 border-t border-slate-50 flex items-center"
                >
                  {scale.ticks.map((t, i) => (
                    <div
                      key={i}
                      style={{ left: `${t.left}%` }}
                      className="absolute top-0 bottom-0 w-px bg-slate-50"
                    />
                  ))}
                  <div
                    style={{ left: `${scale.todayLeft}%` }}
                    className="absolute top-0 bottom-0 w-px bg-amber-400/70 border-l border-dashed border-amber-400"
                  />
                  <div
                    title={label}
                    style={{ left: `${left}%`, width: `${width}%` }}
                    className={`absolute h-5 rounded-full flex items-center px-2 cursor-default ${
                      isRelieved
                        ? "bg-slate-300"
                        : "bg-linear-to-r from-blue-500 to-blue-600"
                    }`}
                  >
                    {width > 12 && (
                      <span className="text-[10px] font-bold text-white truncate">
                        {formatTenure(tenure)}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4 pt-4 border-t border-slate-100">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
          <span className="w-3 h-3 rounded-full bg-linear-to-r from-blue-500 to-blue-600" />
          Active
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
          <span className="w-3 h-3 rounded-full bg-slate-300" />
          Relieved
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
          <span className="w-3 border-t border-dashed border-amber-400" />
          Today
        </div>
      </div>
    </div>
  );
};

export default ExperienceTimeline;
