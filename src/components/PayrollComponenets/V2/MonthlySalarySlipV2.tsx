import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { useEmpActiveList } from "@/hooks/useEmployees";
import { useCurrentSalaryV2, useGeneratePayrollJsonV2 } from "@/hooks/usePayroll";
import { useGetMyleaveBalance } from "@/hooks/useLeave";
import { useMonthlyAttendanceGrid } from "@/hooks/useAttendance";
import {
  User,
  Calendar,
  FileCheck,
  MinusCircle,
  MessageSquare,
  Settings2,
  ChevronDown,
  IndianRupee,
  CheckCircle2,
  XCircle,
  Wand2,
} from "lucide-react";
import Spinner from "@/components/ui/Spinner";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

type PayrollForm = {
  empId: number | string;
  month: string;
  year: number;
  unpaidLeaveDays: number;
  leavesTaken: number;
  totalLeaves: number;
  remarks: string;
};

const MonthlySalarySlipV2 = () => {
  const { data: empData, isLoading } = useEmpActiveList();
  const { mutate, isPending } = useGeneratePayrollJsonV2();

  const defaultPeriod = useMemo(() => {
    const now = new Date();
    const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    return {
      month: months[prev.getMonth()],
      year: prev.getFullYear(),
    };
  }, []);

  const { register, handleSubmit, watch, reset, setValue } = useForm<PayrollForm>({
    defaultValues: {
      empId: "",
      month: defaultPeriod.month,
      year: defaultPeriod.year,
      unpaidLeaveDays: undefined,
      leavesTaken: undefined,
      totalLeaves: undefined,
      remarks: "",
    },
  });

  const watchedEmpId = watch("empId");
  const watchedMonth = watch("month");
  const watchedYear = watch("year");
  const watchedMonthNumber = months.indexOf(watchedMonth) + 1;

  const { data: salaryData, isLoading: isSalaryLoading } = useCurrentSalaryV2(watchedEmpId);

  // Auto-fill inputs: current leave balance + this month's attendance (absent / half-day)
  const { data: leaveBalance } = useGetMyleaveBalance(watchedEmpId);
  const { data: gridData, isLoading: isGridLoading } = useMonthlyAttendanceGrid(
    watchedMonthNumber,
    watchedYear,
  );

  const empMonthSummary = useMemo(() => {
    const employees = gridData?.employees ?? [];
    return employees.find((e: any) => String(e.id) === String(watchedEmpId))?.summary;
  }, [gridData, watchedEmpId]);

  const isAutoFilling = !!watchedEmpId && (isGridLoading || (!leaveBalance && !empMonthSummary));

  useEffect(() => {
    if (!watchedEmpId) return;

    if (leaveBalance) {
      const balance = Number(leaveBalance.totalLeave) || 0;
      setValue("totalLeaves", Math.max(0, balance));

      if (empMonthSummary) {
        const absentDays = Number(empMonthSummary.A) || 0;
        const halfDays = Number(empMonthSummary.HA) || 0;
        const leaveDays = Number(empMonthSummary.Leave) || 0;
        const balanceOverdraft = Math.max(0, -balance);
        const unpaid = absentDays + halfDays * 0.5 + balanceOverdraft;

        setValue("leavesTaken", leaveDays);
        setValue("unpaidLeaveDays", Math.round(unpaid * 100) / 100);
      }
    }
  }, [watchedEmpId, leaveBalance, empMonthSummary, setValue]);

  if (isLoading) return <Spinner />;

  const employees = empData?.data ?? [];

  const onSubmit = (data: PayrollForm) => {
  mutate(data, {
    onSuccess: () => {
      reset();
    },
  });
};

  return (
    <div className="bg-white rounded-lg overflow-hidden">
      <div className="p-4 md:p-6 border-b border-slate-100 bg-slate-50/50">
        <div className="flex items-center gap-2">
          <Settings2 size={20} className="text-blue-600" />

          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
            Monthly Salary Slip Generator
            <span className="px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide bg-blue-100 text-blue-700 rounded-lg border border-blue-200">
              New
            </span>
          </h3>
        </div>

        <p className="text-[10px] text-slate-500 font-bold uppercase mt-1 tracking-tight">
          Generate modern salary slips with advanced payroll structure and
          yearly salary calculations
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
          <div className="md:col-span-2 lg:col-span-1">
            <label className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 mb-1.5 tracking-widest">
              <User size={12} /> Target Employee
            </label>
            <div className="relative">
              <select
                {...register("empId", { required: true })}
                className="w-full appearance-none px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all cursor-pointer"
              >
                <option value="">Select an active employee</option>
                {employees.map((emp: any) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.user?.fullName} ({emp.employeeCode})
                  </option>
                ))}
              </select>
              <ChevronDown
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                size={16}
              />
            </div>
          </div>

          {watchedEmpId && (
            <div className="md:col-span-2 lg:col-span-1">
              {isSalaryLoading ? (
                <div className="flex items-center gap-2 px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <div className="h-3 w-3 rounded-full bg-blue-400 animate-pulse" />
                  <span className="text-[10px] font-semibold uppercase text-slate-400 tracking-widest">Loading salary structure…</span>
                </div>
              ) : salaryData ? (
                <div className="bg-slate-50 border border-slate-200 rounded-lg overflow-hidden">
                  <div className="px-4 py-2 border-b border-slate-200 bg-white flex items-center gap-2">
                    <IndianRupee size={12} className="text-blue-500" />
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Salary Structure</span>
                    <span className="ml-auto text-[9px] font-bold text-slate-400 uppercase tracking-widest">Read-only</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-slate-200">
                    <SalaryChip label="Basic" value={salaryData.basic?.monthly} />
                    <SalaryChip label="HRA" value={salaryData.hra?.monthly} />
                    <SalaryChip label="Flexi Allowance" value={salaryData.flexiAllowance?.monthly} />
                    <SalaryChip label="EPF (Employee)" value={salaryData.epfEmployee?.monthly} />
                    <SalaryChip label="EPF (Employer)" value={salaryData.epfEmployer?.monthly} />
                    <SalaryChip label="Bond Security" value={salaryData.bondSecurityMoney?.monthly} />
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-slate-200 border-t border-slate-200">
                    <PolicyFlag label="HRA Included" active={salaryData.hra?.monthly > 0} />
                    <PolicyFlag label="Flexi Allowance" active={salaryData.flexiAllowance?.monthly > 0} />
                    <PolicyFlag label="EPF Contribution" active={salaryData.epfEmployee?.monthly > 0} />
                    <PolicyFlag label="Bond Security" active={salaryData.bondSecurityMoney?.monthly > 0} />
                    <PolicyFlag label="TDS Deduction" active={salaryData.tds?.monthly > 0} />
                  </div>
                  <div className="px-4 py-2.5 bg-slate-900 flex items-center justify-between">
                    <span className="text-[9px] font-semibold uppercase tracking-wide text-slate-400">Annual CTC</span>
                    <span className="text-sm font-semibold text-white font-mono tracking-tight">
                      ₹{Number(salaryData.annualCTC || 0).toLocaleString()}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="px-4 py-3 bg-amber-50 border border-amber-200 rounded-lg">
                  <span className="text-[10px] font-semibold uppercase text-amber-600 tracking-widest">No salary structure configured for this employee</span>
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 mb-1.5 tracking-widest">
                <Calendar size={12} /> Month
              </label>
              <div className="relative">
                <select
                  {...register("month")}
                  className="w-full appearance-none px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
                >
                  {months.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                  size={14}
                />
              </div>
            </div>
            <div>
              <label className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 mb-1.5 tracking-widest">
                Year
              </label>
              <input
                type="text"
                {...register("year", { valueAsNumber: true })}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>

          <div className="md:col-span-2 pt-4 border-t border-slate-100 flex items-center gap-2">
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
              Leave & Deduction Policy
            </p>
            {watchedEmpId && (
              <span className="flex items-center gap-1 text-[9px] font-bold text-blue-600 uppercase tracking-widest">
                <Wand2 size={10} className={isAutoFilling ? "animate-pulse" : ""} />
                {isAutoFilling ? "Calculating…" : "Auto-filled — you can edit"}
              </span>
            )}
          </div>

          <div>
            <label className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 mb-1.5 tracking-widest">
              <FileCheck size={12} /> Total Leave Balance
            </label>
            <input
                placeholder="0"
              type="text"
              {...register("totalLeaves", { valueAsNumber: true })}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 mb-1.5 tracking-widest">
              <Calendar size={12} /> Leaves Taken
            </label>
            <input
                placeholder="0"
              type="text"
              {...register("leavesTaken", { valueAsNumber: true })}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div className="md:col-span-2 lg:col-span-1">
            <label className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 mb-1.5 tracking-widest">
              <MinusCircle size={12} /> Unpaid Leave Days (Deductions)
            </label>
            <input
                placeholder="0"
              type="text"
              {...register("unpaidLeaveDays", { valueAsNumber: true })}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-rose-600 outline-none focus:ring-2 focus:ring-rose-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 mb-1.5 tracking-widest">
              <MessageSquare size={12} /> Admin Remarks
            </label>
            <textarea
              {...register("remarks")}
              rows={3}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 placeholder:text-slate-300"
              placeholder="E.g. Performance bonus included or leave adjustments..."
            />
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 bg-blue-500 rounded-full animate-pulse" />
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">
              Period:{" "}
              <span className="text-slate-800">
                {watchedMonth} {watchedYear}
              </span>
            </p>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className={`w-full md:w-auto px-10 py-3 rounded-lg text-xs font-semibold uppercase tracking-wide text-white shadow-md transition-all active:scale-95
              ${isPending ? "bg-slate-400" : "bg-blue-600 hover:bg-blue-700"}`}
          >
            {isPending ? "Processing..." : "Generate & Finalize"}
          </button>
        </div>
      </form>
    </div>
  );
};

const PolicyFlag = ({ label, active }: { label: string; active: boolean }) => (
  <div className={`bg-white px-4 py-2.5 flex items-center justify-between gap-2 ${!active ? "opacity-50" : ""}`}>
    <span className="text-[9px] font-semibold uppercase tracking-wide text-slate-500">{label}</span>
    {active ? (
      <CheckCircle2 size={13} className="text-emerald-500 shrink-0" />
    ) : (
      <XCircle size={13} className="text-slate-300 shrink-0" />
    )}
  </div>
);

const SalaryChip = ({ label, value }: { label: string; value: number }) => (
  <div className="bg-white px-4 py-3">
    <p className="text-[9px] font-semibold uppercase tracking-wide text-slate-400 mb-0.5">{label}</p>
    <p className="text-sm font-bold text-slate-900 font-mono">
      {value > 0 ? `₹${Number(value).toLocaleString()}` : <span className="text-slate-300 text-xs">—</span>}
    </p>
  </div>
);

export default MonthlySalarySlipV2;
