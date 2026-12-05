import { useEmpActiveList } from "@/hooks/useEmployees";
import { useUpsertSalary } from "@/hooks/usePayroll";
import Spinner from "../ui/Spinner";
import { useForm } from "react-hook-form";
import { 
  User, 
  IndianRupee, 
  Settings2, 
  ShieldCheck, 
  MessageSquare, 
  ChevronDown,
  PlusCircle
} from "lucide-react";

type PayrollFormInput = {
  empId: string;
  basic: number;
  includeHra: boolean;
  includeSpecialAllowance: boolean;
  specialAllowance: number;
  includeGratuity: boolean;
  gratuityAmount?: number;
  includeTds: boolean;
  remarks: string;
};

const CreatePayroll = () => {
  const { data, isLoading } = useEmpActiveList();
  const { mutate, isPending } = useUpsertSalary();

  const employees = data?.data ?? [];

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<PayrollFormInput>({
    defaultValues: {
      empId: "",
      basic: 0,
      includeHra: false,
      includeSpecialAllowance: false,
      specialAllowance: 0,
      includeGratuity: true,
      includeTds: false,
      remarks: "",
    },
  });

  const includeSpecialAllowance = watch("includeSpecialAllowance");
  const includeGratuity = watch("includeGratuity");

  if (isLoading) return <Spinner />;

  const onSubmit = (formData: PayrollFormInput) => {
    mutate(
      {
        ...formData,
        empId: String(formData.empId),
      },
      {
        onSuccess: () => reset(),
      }
    );
  };

  return (
    <div className="bg-white rounded-lg overflow-hidden">
      <div className="p-4 md:p-6 border-b border-slate-100 bg-slate-50/50">
        <div className="flex items-center gap-2">
          <Settings2 size={20} className="text-blue-600" />
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest">
            Define Salary Structure
          </h3>
        </div>
        <p className="text-[10px] text-slate-500 font-bold uppercase mt-1 tracking-tight">
          Set base earnings and tax configurations for the employee
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          
          <div>
            <label className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 mb-1.5 tracking-widest">
              <User size={12} /> Target Employee
            </label>
            <div className="relative">
              <select
                {...register("empId", { required: "Employee is required" })}
                className="w-full appearance-none px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all cursor-pointer"
              >
                <option value="">Select Employee</option>
                {employees.map((emp: any) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.user?.fullName} ({emp.employeeCode})
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
            </div>
            {errors.empId && (
              <p className="mt-1 text-[10px] font-bold text-rose-500 uppercase">{errors.empId.message}</p>
            )}
          </div>

          <div>
            <label className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 mb-1.5 tracking-widest">
              <IndianRupee size={12} /> Basic Salary (Monthly)
            </label>
            <div className="relative">
              <input
                type="text"
                {...register("basic", {
                  required: "Basic salary is required",
                  min: { value: 1, message: "Must be greater than 0" },
                  valueAsNumber: true,
                })}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
            </div>
            {errors.basic && (
              <p className="mt-1 text-[10px] font-bold text-rose-500 uppercase">{errors.basic.message}</p>
            )}
          </div>

          <div className="md:col-span-2 py-4 border-y border-slate-100 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {(
              [
                ["includeHra", "Include HRA"],
                ["includeSpecialAllowance", "Special Allowance"],
                ["includeGratuity", "Include Gratuity"],
                ["includeTds", "Include TDS"],
              ] as const
            ).map(([key, label]) => (
              <label key={key} className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-100 transition-colors">
                <input 
                  type="checkbox" 
                  {...register(key)} 
                  className="w-4 h-4 text-blue-600 border-slate-300 rounded-lg focus:ring-blue-500"
                />
                <span className="text-[11px] font-bold text-slate-600 uppercase tracking-tight">{label}</span>
              </label>
            ))}
          </div>

          {includeSpecialAllowance && (
            <div className="animate-in fade-in slide-in-from-top-2 duration-300">
              <label className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 mb-1.5 tracking-widest">
                Special Allowance Amount
              </label>
              <input
                type="text"
                {...register("specialAllowance", {
                  valueAsNumber: true,
                  min: { value: 0, message: "Cannot be negative" },
                })}
                className="w-full px-4 py-2 bg-blue-50/50 border border-blue-100 rounded-lg text-sm font-bold text-blue-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          )}

          {includeGratuity && (
            <div className="animate-in fade-in slide-in-from-top-2 duration-300">
              <label className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 mb-1.5 tracking-widest">
                Gratuity Amount <span className="normal-case font-medium opacity-60 ml-1">(Optional)</span>
              </label>
              <input
                type="text"
                placeholder="Defaults to 10% of Basic"
                {...register("gratuityAmount", {
                  valueAsNumber: true,
                  min: { value: 0, message: "Cannot be negative" },
                })}
                className="w-full px-4 py-2 bg-emerald-50/50 border border-emerald-100 rounded-lg text-sm font-bold text-emerald-700 outline-none focus:ring-2 focus:ring-emerald-500 placeholder:text-emerald-300"
              />
            </div>
          )}

          <div className="md:col-span-2">
            <label className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 mb-1.5 tracking-widest">
              <MessageSquare size={12} /> Payroll Remarks
            </label>
            <textarea
              rows={3}
              {...register("remarks")}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 placeholder:text-slate-300"
              placeholder="Notes regarding specific salary adjustments..."
            />
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-400">
            <ShieldCheck size={16} />
            <p className="text-[10px] font-bold uppercase tracking-widest">Encrypted Structure Storage</p>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className={`w-full md:w-auto px-10 py-3 rounded-lg text-xs font-semibold uppercase tracking-wide text-white shadow-md transition-all active:scale-95
              ${isPending ? "bg-slate-400" : "bg-blue-600 hover:bg-blue-700"}`}
          >
            {isPending ? "Saving..." : (
              <div className="flex items-center gap-2">
                <PlusCircle size={16} />
                Save Salary Structure
              </div>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePayroll;