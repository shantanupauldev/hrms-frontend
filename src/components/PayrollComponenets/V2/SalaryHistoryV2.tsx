import { getRouteApi } from "@tanstack/react-router";

import { Calendar, History, Briefcase, ShieldCheck } from "lucide-react";

import Spinner from "@/components/ui/Spinner";

import { useHistorySalaryV2 } from "@/hooks/usePayroll";

const routeApi = getRouteApi("/_pathlessPayroll/emp/salary-history/$empId");

const SalaryHistoryV2 = () => {
  const empId = routeApi.useLoaderData();

  const { data, isLoading, isError } = useHistorySalaryV2(empId);

  if (isLoading) return <Spinner />;

  if (isError || !data) {
    return (
      <div className="bg-rose-50 border border-rose-100 rounded-lg p-8 text-center">
        <p className="text-rose-600 text-xs font-semibold uppercase tracking-wide">
          Failed To Load Salary History
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {data.map((salary: any) => {
        const includeHra = salary.hra?.monthly > 0;

        const includeFlexi = salary.flexiAllowance?.monthly > 0;

        const includeEpf =
          salary.epfEmployee?.monthly > 0 || salary.epfEmployer?.monthly > 0;

        const includeBond = salary.bondSecurityMoney?.monthly > 0;

        const includeTds = salary.tds?.monthly > 0;

        return (
          <div
            key={salary.id}
            className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-xs"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 px-6 py-5 border-b border-slate-100 bg-slate-50/50">
              <div>
                <h2 className="text-lg font-semibold uppercase text-slate-800">
                  Salary Structure #{salary.id}
                </h2>

                <div className="flex items-center gap-2 mt-2 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                  <Calendar size={12} />
                  {salary.effectiveFrom} — {salary.effectiveTo ?? "Present"}
                </div>
              </div>

              <div className="bg-emerald-50 border border-emerald-100 rounded-lg px-5 py-3 text-right">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-500">
                  Annual CTC
                </p>

                <h2 className="text-xl font-bold text-emerald-700 mt-1">
                  ₹{Number(salary.annualCTC).toLocaleString()}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
              <div className="space-y-5">
                <div className="flex items-center gap-2">
                  <Briefcase size={16} className="text-slate-400" />

                  <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Earnings Breakdown
                  </h3>
                </div>

                <SalaryRow
                  label="Basic Salary"
                  monthly={salary.basic?.monthly}
                  yearly={salary.basic?.yearly}
                  highlight
                />

                <SalaryRow
                  label="HRA"
                  monthly={salary.hra?.monthly}
                  yearly={salary.hra?.yearly}
                  color="text-blue-600"
                />

                <SalaryRow
                  label="Flexi Allowance"
                  monthly={salary.flexiAllowance?.monthly}
                  yearly={salary.flexiAllowance?.yearly}
                  color="text-indigo-600"
                />

                <SalaryRow
                  label="EPF Employee"
                  monthly={salary.epfEmployee?.monthly}
                  yearly={salary.epfEmployee?.yearly}
                  color="text-emerald-600"
                />

                <SalaryRow
                  label="EPF Employer"
                  monthly={salary.epfEmployer?.monthly}
                  yearly={salary.epfEmployer?.yearly}
                  color="text-emerald-600"
                />

                <SalaryRow
                  label="Bond Security"
                  monthly={salary.bondSecurityMoney?.monthly}
                  yearly={salary.bondSecurityMoney?.yearly}
                  color="text-amber-600"
                />
              </div>

              <div className="space-y-5">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-slate-400" />

                  <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Configurations
                  </h3>
                </div>

                <Flag label="Include HRA" active={includeHra} />

                <Flag label="Flexi Allowance" active={includeFlexi} />

                <Flag label="Include EPF" active={includeEpf} />

                <Flag label="Bond Security" active={includeBond} />

                {salary.remarks && (
                  <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mt-6">
                    <div className="flex items-center gap-2 mb-2">
                      <History size={14} className="text-blue-500" />

                      <p className="text-[10px] font-semibold uppercase tracking-wide text-blue-400">
                        Remarks
                      </p>
                    </div>

                    <p className="text-sm text-slate-700 font-medium leading-relaxed">
                      {salary.remarks}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const SalaryRow = ({
  label,
  monthly,
  yearly,
  color = "text-slate-800",
  highlight = false,
}: any) => (
  <div className="flex items-start justify-between gap-4">
    <div>
      <p className="text-sm font-bold text-slate-700">{label}</p>

      <div className="flex items-center gap-2 mt-1">
        <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
          Monthly
        </span>

        <span
          className={`${
            highlight ? "text-base font-semibold" : "text-sm font-bold"
          } ${color}`}
        >
          ₹{Number(monthly || 0).toLocaleString()}
        </span>
      </div>
    </div>

    <div className="text-right">
      <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
        Yearly
      </p>

      <p
        className={`mt-1 ${
          highlight ? "text-base font-semibold" : "text-sm font-bold"
        } ${color}`}
      >
        ₹{Number(yearly || 0).toLocaleString()}
      </p>
    </div>
  </div>
);

const Flag = ({ label, active }: { label: string; active: boolean }) => (
  <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border border-slate-100">
    <span className="text-[11px] font-bold uppercase tracking-tight text-slate-600">
      {label}
    </span>

    <span
      className={`text-[10px] font-semibold uppercase tracking-wide ${
        active ? "text-emerald-600" : "text-slate-300"
      }`}
    >
      {active ? "Enabled" : "Disabled"}
    </span>
  </div>
);

export default SalaryHistoryV2;
