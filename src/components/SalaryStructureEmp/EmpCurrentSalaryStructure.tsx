import {
  Wallet,
  Calendar,
  Building2,
  BadgeIndianRupee,
  ShieldCheck,
  Briefcase,
  Info,
} from "lucide-react";

import Spinner from "@/components/ui/Spinner";
import { useEmpSelfCurrentSalaryV2 } from "@/hooks/usePayroll";

const currency = (value: number) =>
  `₹${Number(value || 0).toLocaleString("en-IN")}`;

const EmpCurrentSalaryStructure = () => {
  const { data, isPending } = useEmpSelfCurrentSalaryV2();

  if (isPending) return <Spinner />;

  if (!data) {
    return (
      <div className="flex items-center gap-2.5 p-3 bg-blue-50 border border-blue-100 rounded-lg">
        <Info size={16} className="text-blue-500 shrink-0" />
        <p className="text-xs font-medium text-blue-700">
          Salary structure not configured yet — contact HR
        </p>
      </div>
    );
  }

  const {
    employee,
    grossSalary,
    basic,
    hra,
    flexiAllowance,
    epfEmployee,
    epfEmployer,
    bondSecurityMoney,
    effectiveFrom,
    remarks,
  } = data;

  return (
    <div className="space-y-4">
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <Wallet size={18} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Current salary structure
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Effective from {effectiveFrom}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
          <InfoCard
            label="Employee"
            value={employee.user.fullName}
            icon={<Briefcase size={15} />}
          />
          <InfoCard
            label="Department"
            value={employee.department}
            icon={<Building2 size={15} />}
          />
          <InfoCard
            label="Designation"
            value={employee.designation}
            icon={<BadgeIndianRupee size={15} />}
          />
          <InfoCard
            label="Effective from"
            value={effectiveFrom}
            icon={<Calendar size={15} />}
          />
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-900">
            Salary breakdown
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                  Component
                </th>
                <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-right">
                  Monthly
                </th>
                <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-right">
                  Yearly
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              <SalaryRow
                label="Basic salary"
                monthly={basic?.monthly}
                yearly={basic?.yearly}
              />
              <SalaryRow label="HRA" monthly={hra?.monthly} yearly={hra?.yearly} />
              <SalaryRow
                label="Flexi allowance"
                monthly={flexiAllowance?.monthly}
                yearly={flexiAllowance?.yearly}
              />
              <SalaryRow
                label="EPF employee"
                monthly={epfEmployee?.monthly}
                yearly={epfEmployee?.yearly}
              />
              <SalaryRow
                label="EPF employer"
                monthly={epfEmployer?.monthly}
                yearly={epfEmployer?.yearly}
              />
              <SalaryRow
                label="Bond security"
                monthly={bondSecurityMoney?.monthly}
                yearly={bondSecurityMoney?.yearly}
              />

              <tr className="bg-blue-50/60">
                <td className="px-6 py-4 text-sm font-semibold text-blue-700">
                  Gross salary
                </td>
                <td className="px-6 py-4 text-right text-sm font-semibold text-blue-700">
                  {currency(grossSalary?.monthly)}
                </td>
                <td className="px-6 py-4 text-right text-sm font-semibold text-blue-700">
                  {currency(grossSalary?.yearly)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {remarks && (
        <div className="flex items-start gap-2.5 p-3 bg-amber-50 border border-amber-100 rounded-lg">
          <ShieldCheck size={16} className="text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold text-amber-700">Remarks</p>
            <p className="text-sm text-slate-700 mt-0.5">{remarks}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmpCurrentSalaryStructure;

function InfoCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-slate-50 border border-slate-100 rounded-lg p-3">
      <div className="flex items-center gap-1.5 text-slate-400">
        {icon}
        <p className="text-[11px] font-medium">{label}</p>
      </div>
      <p className="mt-1.5 text-sm font-semibold text-slate-800">
        {value || "—"}
      </p>
    </div>
  );
}

function SalaryRow({
  label,
  monthly,
  yearly,
}: {
  label: string;
  monthly: number;
  yearly: number;
}) {
  return (
    <tr className="hover:bg-slate-50/80 transition-colors">
      <td className="px-6 py-3 text-sm font-medium text-slate-700">{label}</td>
      <td className="px-6 py-3 text-right text-sm font-medium text-slate-800">
        {currency(monthly)}
      </td>
      <td className="px-6 py-3 text-right text-sm font-medium text-slate-800">
        {currency(yearly)}
      </td>
    </tr>
  );
}
