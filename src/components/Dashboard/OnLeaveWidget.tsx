import { CalendarOff, CheckCircle2 } from "lucide-react";
import { useOnLeaveTodayAndTomorrow } from "@/hooks/useLeave";
import Spinner from "@/components/ui/Spinner";

const halfDayLabel = (period?: string | null) => {
  if (period === "FIRST_HALF") return "1st half";
  if (period === "SECOND_HALF") return "2nd half";
  return null;
};

const PersonRow = ({ person }: { person: any }) => (
  <div className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-100 rounded-lg">
    <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-semibold uppercase shrink-0">
      {person.name?.charAt(0) || "?"}
    </div>
    <div className="min-w-0 flex-1">
      <p className="text-sm font-semibold text-slate-800 truncate">
        {person.name ?? "—"}
      </p>
      <p className="text-xs text-slate-400 truncate">
        {person.designation}
        {person.department ? ` · ${person.department}` : ""}
      </p>
    </div>
    <div className="flex flex-col items-end gap-1 shrink-0">
      <span className="px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wide border bg-amber-50 text-amber-600 border-amber-100">
        {person.leaveLabel ?? person.leaveType?.replaceAll("_", " ")}
      </span>
      {halfDayLabel(person.halfDayPeriod) && (
        <span className="px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wide border bg-violet-50 text-violet-600 border-violet-100">
          {halfDayLabel(person.halfDayPeriod)}
        </span>
      )}
    </div>
  </div>
);

const EmptyColumn = ({
  label,
  nonWorkingReason,
}: {
  label: string;
  nonWorkingReason?: string | null;
}) => (
  <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
    <CheckCircle2 size={22} className="text-emerald-300" />
    <p className="text-xs font-medium text-slate-400">
      {nonWorkingReason
        ? `It's ${
            nonWorkingReason === "Weekend"
              ? "a weekend"
              : `a holiday (${nonWorkingReason})`
          } — no one on leave ${label}`
        : `No one is on leave ${label}`}
    </p>
  </div>
);

const OnLeaveWidget = () => {
  const { data, isLoading } = useOnLeaveTodayAndTomorrow();

  if (isLoading) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl h-40 flex items-center justify-center">
        <Spinner size="sm" />
      </div>
    );
  }

  const today = data?.today ?? [];
  const tomorrow = data?.tomorrow ?? [];
  const tomorrowNonWorkingReason = data?.tomorrowNonWorkingReason ?? null;

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex items-center gap-2.5">
        <div className="h-9 w-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
          <CalendarOff size={18} />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Who's on leave
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Approved leave across the company
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
        <div className="p-4 space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-1">
            Today · {today.length}
          </p>
          {today.length === 0 ? (
            <EmptyColumn label="today" />
          ) : (
            today.map((person: any, idx: number) => (
              <PersonRow key={`${person.employeeId}-${idx}`} person={person} />
            ))
          )}
        </div>

        <div className="p-4 space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-1 flex items-center gap-1.5 flex-wrap">
            Tomorrow · {tomorrow.length}
            {tomorrowNonWorkingReason && (
              <span className="px-1.5 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wide border bg-slate-100 text-slate-500 border-slate-200">
                {tomorrowNonWorkingReason === "Weekend"
                  ? "Weekend"
                  : tomorrowNonWorkingReason}
              </span>
            )}
          </p>
          {tomorrow.length === 0 ? (
            <EmptyColumn
              label="tomorrow"
              nonWorkingReason={tomorrowNonWorkingReason}
            />
          ) : (
            tomorrow.map((person: any, idx: number) => (
              <PersonRow key={`${person.employeeId}-${idx}`} person={person} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default OnLeaveWidget;
