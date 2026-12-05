import { useMemo } from "react";
import { useForm } from "react-hook-form";
import Spinner from "../ui/Spinner";
import { useEmpActiveList } from "@/hooks/useEmployees";
import { useGeneratePayrollJson } from "@/hooks/usePayroll";
import {
  User,
  Calendar,
  FileCheck,
  MinusCircle,
  MessageSquare,
  Settings2,
  ChevronDown,
} from "lucide-react";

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

const PayrollPdf = () => {
  const { data: empData, isLoading } = useEmpActiveList();
  const { mutate, isPending } = useGeneratePayrollJson();

  const defaultPeriod = useMemo(() => {
    const now = new Date();
    const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    return {
      month: months[prev.getMonth()],
      year: prev.getFullYear(),
    };
  }, []);

  const { register, handleSubmit, watch } = useForm<PayrollForm>({
    defaultValues: {
      empId: "",
      month: defaultPeriod.month,
      year: defaultPeriod.year,
      unpaidLeaveDays: 0,
      leavesTaken: 0,
      totalLeaves: 0,
      remarks: "",
    },
  });

  const watchedMonth = watch("month");
  const watchedYear = watch("year");

  if (isLoading) return <Spinner />;

  const employees = empData?.data ?? [];

  const onSubmit = (data: PayrollForm) => {
    mutate(data);
  };

  return (
    <div className="bg-white rounded-lg overflow-hidden">
      <div className="p-4 md:p-6 border-b border-slate-100 bg-slate-50/50">
        <div className="flex items-center gap-2">
          <Settings2 size={20} className="text-blue-600" />
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest">
            Salary Slip Generator
          </h3>
          <span className="px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide bg-slate-200 text-slate-700 rounded-lg border border-slate-300">
            Old
          </span>
        </div>
        <p className="text-[10px] text-slate-500 font-bold uppercase mt-1 tracking-tight flex items-center gap-2">
          Configure monthly leave deductions and payroll parameters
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
                type="number"
                {...register("year", { valueAsNumber: true })}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>

          <div className="md:col-span-2 pt-4 border-t border-slate-100">
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
              Leave & Deduction Policy
            </p>
          </div>

          <div>
            <label className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 mb-1.5 tracking-widest">
              <FileCheck size={12} /> Total Leave Balance
            </label>
            <input
              type="number"
              {...register("totalLeaves", { valueAsNumber: true })}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 mb-1.5 tracking-widest">
              <Calendar size={12} /> Leaves Taken
            </label>
            <input
              type="number"
              {...register("leavesTaken", { valueAsNumber: true })}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div className="md:col-span-2 lg:col-span-1">
            <label className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 mb-1.5 tracking-widest">
              <MinusCircle size={12} /> Unpaid Leave Days (Deductions)
            </label>
            <input
              type="number"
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

export default PayrollPdf;
