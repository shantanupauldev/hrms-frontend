import { useCurrentSalaryV2 } from "@/hooks/usePayroll";
import { getRouteApi, useNavigate } from "@tanstack/react-router";
import {
  User,
  IndianRupee,
  ShieldCheck,
  Calendar,
  Info,
  History,
  Wallet,
  Table as TableIcon,
  CheckCircle2,
  XCircle,
  ArrowLeft,
} from "lucide-react";
import Spinner from "@/components/ui/Spinner";

const routeApi = getRouteApi("/_pathlessPayroll/emp/current-salary/$empId");

const CurrentSalaryV2 = () => {
  const empId = routeApi.useLoaderData();
  const navigate = useNavigate();
  const { data, isLoading, isError } = useCurrentSalaryV2(empId);

  if (isLoading) return <Spinner />;

  if (isError || !data) {
    return (
      <div className="p-8 text-center bg-slate-50 border border-slate-200 rounded-lg m-6">
        <p className="text-rose-600 font-bold uppercase text-xs tracking-widest text-center">
          Failed to load salary structure
        </p>
      </div>
    );
  }

  const {
    employee,
    basic,
    hra,
    flexiAllowance,
    epfEmployee,
    epfEmployer,
    bondSecurityMoney,
    tds,
    annualCTC,
    effectiveFrom,
    effectiveTo,
    remarks,
    updatedAt,
  } = data;

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4">
        <div>
          <button
            onClick={() => navigate({ to: "/payroll-managements" })}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 transition-all text-xs font-semibold uppercase tracking-wide text-slate-600 cursor-pointer"
          >
            <ArrowLeft size={14} /> Back to Directory
          </button>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 border border-slate-200 rounded-lg bg-white shadow-xs">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-slate-900 rounded-lg flex items-center justify-center text-white shadow-lg">
              <IndianRupee size={24} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-800 uppercase tracking-tight leading-none">
                Compensation Structure
              </h2>
              <div className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 tracking-widest mt-2">
                <Calendar size={12} /> Effective: {effectiveFrom} — {effectiveTo ?? "PRESENT"}
              </div>
            </div>
          </div>
          <span className="px-4 py-1.5 rounded-lg text-[10px] font-semibold uppercase tracking-wide bg-emerald-50 text-emerald-700 border border-emerald-200">
            Verified Active
          </span>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <Section title="Employee Context" icon={<User size={16} />}>
            <div className="space-y-4">
              <Attribute label="Full Name" value={employee.user.fullName} />
              <Attribute label="Personnel ID" value={employee.employeeCode} font="mono" />
              <Attribute label="Designation" value={employee.designation} />
              <Attribute label="Department" value={employee.department} />
            </div>
          </Section>

          <Section title="Package Summary" icon={<Wallet size={16} />}>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <p className="text-[9px] font-semibold uppercase text-slate-400 tracking-widest mb-1">
                Total Annual CTC
              </p>
              <p className="text-3xl font-bold text-slate-900 tracking-tight">
                ₹{fmt(annualCTC)}
              </p>
            </div>
          </Section>

          <Section title="System Audit" icon={<History size={16} />}>
            <div className="space-y-4">
              <Attribute label="Last Updated" value={new Date(updatedAt).toLocaleString()} />
              <Attribute label="Audit Status" value="Verified" color="text-emerald-600" />
            </div>
          </Section>
        </div>

        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="px-5 py-3 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TableIcon size={16} className="text-slate-400" />
                <h3 className="text-[11px] font-semibold uppercase text-slate-500 tracking-widest">
                  Payroll Breakdown Sheet
                </h3>
              </div>
              <span className="text-[9px] font-bold text-slate-400 uppercase italic">
                Figures in INR (₹)
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[10px] font-semibold uppercase tracking-wide text-slate-400 border-b border-slate-200">
                    <th className="px-6 py-3 border-r border-slate-200">Component</th>
                    <th className="px-6 py-3 border-r border-slate-200 text-right">Monthly</th>
                    <th className="px-6 py-3 text-right">Annually</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">

                  <tr className="bg-slate-50/30">
                    <td className="px-6 py-4 border-r border-slate-200 text-xs font-semibold text-slate-700 uppercase tracking-tight">
                      Basic Salary
                    </td>
                    <td className="px-6 py-4 border-r border-slate-200 text-right text-xs font-bold text-slate-900 font-mono">
                      ₹{fmt(basic?.monthly || 0)}
                    </td>
                    <td className="px-6 py-4 text-right text-xs font-bold text-slate-900 font-mono">
                      ₹{fmt(basic?.yearly || 0)}
                    </td>
                  </tr>

                  <RowItem label="House Rent Allowance" m={hra?.monthly || 0} y={hra?.yearly || 0} />
                  <RowItem label="Flexi Allowance" m={flexiAllowance?.monthly || 0} y={flexiAllowance?.yearly || 0} />
                  <RowItem label="EPF Employee" m={epfEmployee?.monthly || 0} y={epfEmployee?.yearly || 0} />
                  <RowItem label="EPF Employer" m={epfEmployer?.monthly || 0} y={epfEmployer?.yearly || 0} />
                  <RowItem label="Bond Security" m={bondSecurityMoney?.monthly || 0} y={bondSecurityMoney?.yearly || 0} />
                </tbody>

                <tfoot>
                  <tr className="bg-blue-600 text-white font-semibold uppercase tracking-wide text-xs">
                    <td className="px-6 py-4 border-r border-slate-700">Net Annual Package</td>
                    <td className="px-6 py-4 border-r border-slate-700 text-right text-[10px] text-slate-400 italic">Projected Annual</td>
                    <td className="px-6 py-4 text-right text-sm font-semibold tracking-tight">
                      ₹{fmt(annualCTC)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Section title="Policy Application" icon={<ShieldCheck size={16} />}>
              <div className="space-y-2">
                <Flag label="HRA Included" active={hra?.monthly > 0} />
                <Flag label="Flexi Allowance" active={flexiAllowance?.monthly > 0} />
                <Flag label="EPF Contribution" active={epfEmployee?.monthly > 0} />
                <Flag label="Bond Security" active={bondSecurityMoney?.monthly > 0} />
                <Flag label="TDS Deduction" active={tds?.monthly > 0} />
              </div>
            </Section>

            {remarks && (
              <div className="bg-slate-50 border border-slate-200 p-5 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <Info size={14} className="text-slate-400" />
                  <span className="text-[10px] font-semibold uppercase text-slate-400 tracking-widest">Administrative Remarks</span>
                </div>
                <p className="text-xs font-medium text-slate-600 leading-relaxed italic">
                  "{remarks}"
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const RowItem = ({ label, m, y }: { label: string; m: number; y: number }) => (
  <tr className="hover:bg-slate-50 transition-colors">
    <td className="px-6 py-4 border-r border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-tight">
      {label}
    </td>
    <td className="px-6 py-4 border-r border-slate-200 text-right text-xs font-bold text-slate-700 font-mono">
      ₹{fmt(m)}
    </td>
    <td className="px-6 py-4 text-right text-xs font-bold text-slate-700 font-mono">
      ₹{fmt(y)}
    </td>
  </tr>
);

const Section = ({ title, icon, children }: any) => (
  <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
    <div className="px-5 py-3 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
      <span className="text-slate-400">{icon}</span>
      <h3 className="text-[11px] font-semibold uppercase text-slate-500 tracking-widest">{title}</h3>
    </div>
    <div className="p-5">{children}</div>
  </div>
);

const Attribute = ({ label, value, font = "sans", color = "text-slate-800" }: any) => (
  <div className="flex justify-between items-center text-sm">
    <span className="text-slate-400 font-bold text-[10px] uppercase tracking-tight">{label}</span>
    <span className={`${font === "mono" ? "font-mono" : "font-sans"} font-bold ${color}`}>{value}</span>
  </div>
);

const Flag = ({ label, active }: any) => (
  <div className={`flex justify-between items-center p-2 px-3 bg-white border border-slate-100 rounded-lg transition-opacity ${active ? 'opacity-100' : 'opacity-50'}`}>
    <span className="text-[10px] font-semibold uppercase text-slate-500 tracking-tight">{label}</span>
    {active ? (
      <CheckCircle2 size={14} className="text-emerald-500" />
    ) : (
      <XCircle size={14} className="text-slate-300" />
    )}
  </div>
);

const fmt = (val: number) => Number(val || 0).toLocaleString();

export default CurrentSalaryV2;