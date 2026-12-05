import { useHistorySalary } from "@/hooks/usePayroll";
import { getRouteApi } from "@tanstack/react-router";
import Spinner from "../ui/Spinner";
import {
  History,
  Calendar,
  CheckCircle2,
  ArrowRight,
  MessageSquare,
  IndianRupee,
  MinusCircle,
} from "lucide-react";

const routeApi = getRouteApi("/_pathlessPayroll/emp/salary-history/$empId");

const SalaryHistory = () => {
  const empId = routeApi.useLoaderData();
  const { data, isLoading, isError } = useHistorySalary(empId);

  if (isLoading) return <Spinner />;

  if (isError || !Array.isArray(data) || data.length === 0) {
    return (
      <div className="p-8 text-center bg-slate-50 border border-slate-200 border-dashed rounded-lg m-4">
        <History className="mx-auto text-slate-300 mb-2" size={32} />
        <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">
          No salary history available
        </p>
      </div>
    );
  }

  const history = [...data].sort(
    (a, b) =>
      new Date(b.effectiveFrom).getTime() - new Date(a.effectiveFrom).getTime(),
  );

  return (
    <div className="space-y-4">
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-1">
          <History className="text-blue-600" size={24} />
          <h2 className="text-xl font-bold text-slate-800 uppercase tracking-tight">
            Compensation Timeline
          </h2>
        </div>
        <p className="text-sm text-slate-500 font-medium">
          Historical tracking of salary components and structural changes.
        </p>
      </div>

      <div className="relative pl-8 md:pl-12 border-l-2 border-slate-200 space-y-12 ml-4">
        {history.map((salary: any) => {
          const isCurrent = salary.effectiveTo === null;

          return (
            <div key={salary.id} className="relative">
              <div
                className={`absolute -left-[2.55rem] md:-left-[3.55rem] top-0 h-6 w-6 rounded-full border-4 flex items-center justify-center
                  ${
                    isCurrent
                      ? "bg-blue-600 border-blue-100 ring-4 ring-blue-50"
                      : "bg-slate-300 border-white ring-4 ring-slate-50"
                  }
                `}
              >
                {isCurrent && <CheckCircle2 size={12} className="text-white" />}
              </div>

              <div
                className={`rounded-lg border shadow-xs transition-all duration-300 hover:shadow-md
                  ${
                    isCurrent
                      ? "bg-white border-blue-200 ring-1 ring-blue-50"
                      : "bg-white border-slate-200"
                  }
                `}
              >
                <div
                  className={`p-4 border-b flex justify-between items-center ${isCurrent ? "bg-blue-50/50 border-blue-100" : "bg-slate-50 border-slate-100"}`}
                >
                  <div className="flex items-center gap-3">
                    <Calendar
                      size={16}
                      className={isCurrent ? "text-blue-600" : "text-slate-400"}
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase text-slate-400 tracking-widest leading-none mb-1">
                        Effective Period
                      </p>
                      <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                        <span>{salary.effectiveFrom}</span>
                        <ArrowRight size={14} className="text-slate-300" />
                        <span>{salary.effectiveTo || "Present"}</span>
                      </div>
                    </div>
                  </div>

                  {isCurrent && (
                    <span className="px-3 py-1 rounded-lg text-[10px] font-semibold uppercase tracking-wide bg-blue-600 text-white shadow-sm">
                      Active
                    </span>
                  )}
                </div>

                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                    <HistoryRow
                      label="Basic Salary"
                      value={salary.basic}
                      highlight
                    />
                    <HistoryRow
                      label="HRA"
                      value={salary.hra}
                      muted={!salary.includeHra}
                    />
                    <HistoryRow
                      label="Special Allowance"
                      value={salary.specialAllowance}
                      muted={!salary.includeSpecialAllowance}
                    />
                    <HistoryRow
                      label="Gratuity"
                      value={salary.gratuity}
                      muted={!salary.includeGratuity}
                    />
                    <HistoryRow
                      label="TDS Deduction"
                      value={salary.tds ?? "0"}
                      muted={!salary.includeTds}
                      isNegative
                    />
                  </div>

                  {salary.remarks && (
                    <div
                      className={`mt-6 p-4 rounded-lg border flex gap-3 ${isCurrent ? "bg-blue-50/30 border-blue-100" : "bg-slate-50 border-slate-200"}`}
                    >
                      <MessageSquare
                        size={16}
                        className="text-slate-400 shrink-0 mt-0.5"
                      />
                      <div className="text-sm">
                        <span className="text-[10px] font-semibold uppercase text-slate-400 tracking-widest block mb-1">
                          Administrative Note
                        </span>
                        <p className="text-slate-600 font-medium leading-relaxed">
                          {salary.remarks}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

function HistoryRow({
  label,
  value,
  highlight,
  muted,
  isNegative,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  muted?: boolean;
  isNegative?: boolean;
}) {
  return (
    <div className="flex justify-between items-center border-b border-slate-50 pb-2">
      <div className="flex items-center gap-2">
        {isNegative ? (
          <MinusCircle
            size={14}
            className={muted ? "text-slate-200" : "text-rose-400"}
          />
        ) : (
          <IndianRupee
            size={14}
            className={muted ? "text-slate-200" : "text-slate-400"}
          />
        )}
        <span
          className={`text-xs font-bold uppercase tracking-tight ${muted ? "text-slate-300 line-through" : "text-slate-500"}`}
        >
          {label}
        </span>
      </div>

      <span
        className={`text-sm font-semibold ${
          highlight
            ? "text-blue-600"
            : isNegative
              ? muted
                ? "text-slate-200"
                : "text-rose-500"
              : muted
                ? "text-slate-300"
                : "text-slate-700"
        }`}
      >
        ₹{Number(value).toLocaleString()}
      </span>
    </div>
  );
}

export default SalaryHistory;
