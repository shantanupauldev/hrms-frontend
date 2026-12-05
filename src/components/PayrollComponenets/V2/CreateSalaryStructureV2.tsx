import { useEffect } from "react";
import { useEmpActiveList } from "@/hooks/useEmployees";
import { useSalaryStructureV2, useCurrentSalaryV2 } from "@/hooks/usePayroll";
import { useForm } from "react-hook-form";

import {
  User,
  IndianRupee,
  Settings2,
  ShieldCheck,
  MessageSquare,
  ChevronDown,
  PlusCircle,
  Landmark,
  BadgeIndianRupee,
  Wallet,
} from "lucide-react";

import Spinner from "@/components/ui/Spinner";

type PayrollFormInput = {
  empId: string;

  grossSalary: number;

  basic: number;

  includeHra: boolean;
  hra?: number;

  includeEpf: boolean;
  epfEmployee?: number;

  includeBondSecurityMoney: boolean;
  bondSecurityMoney?: number;

  includeTds: boolean;
  tds?: number;

  remarks: string;
};

const CreateSalaryStructureV2 = () => {
  const { data, isLoading } = useEmpActiveList();

  const { mutate, isPending } = useSalaryStructureV2();

  const employees = data?.data ?? [];

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm<PayrollFormInput>({
    defaultValues: {
      empId: "",

      grossSalary: undefined,

      basic: undefined,

      includeHra: true,
      hra: undefined,

      includeEpf: true,
      epfEmployee: undefined,

      includeBondSecurityMoney: false,
      bondSecurityMoney: undefined,

      includeTds: false,
      tds: undefined,

      remarks: "",
    },
  });

  const selectedEmpId = watch("empId");

  const includeHra = watch("includeHra");

  const includeEpf = watch("includeEpf");

  const includeBondSecurityMoney = watch("includeBondSecurityMoney");

  const includeTds = watch("includeTds");

  const basicValue = watch("basic");

  const tdsValue = watch("tds");

  const grossSalaryValue = watch("grossSalary");

  const bondSecurityMoneyValue = watch("bondSecurityMoney");

  const selectedEmployeeId = selectedEmpId ? Number(selectedEmpId) : 0;

  const { data: currentSalary } = useCurrentSalaryV2(selectedEmployeeId);

  useEffect(() => {
    if (!currentSalary) return;

    setValue("grossSalary", currentSalary?.grossSalary?.monthly || 0);

    setValue("basic", currentSalary?.basic?.monthly || 0);

    setValue("includeHra", (currentSalary?.hra?.monthly || 0) > 0);

    setValue("hra", currentSalary?.hra?.monthly || 0);

    setValue("includeEpf", (currentSalary?.epfEmployee?.monthly || 0) > 0);

    setValue("epfEmployee", currentSalary?.epfEmployee?.monthly || 0);

    setValue(
      "includeBondSecurityMoney",
      (currentSalary?.bondSecurityMoney?.monthly || 0) > 0,
    );

    setValue(
      "bondSecurityMoney",
      currentSalary?.bondSecurityMoney?.monthly || 0,
    );

    setValue("includeTds", (currentSalary?.tds?.monthly || 0) > 0);

    setValue("tds", currentSalary?.tds?.monthly || 0);

    setValue("remarks", currentSalary?.remarks || "");
  }, [currentSalary, setValue]);

  if (isLoading) return <Spinner />;

  const onSubmit = (formData: PayrollFormInput) => {
    const payload = {
      grossSalary: Number(formData.grossSalary),

      basic: Number(formData.basic),

      includeHra: formData.includeHra,

      hra: formData.includeHra ? Number(formData.hra || 0) : 0,

      includeEpf: formData.includeEpf,

      epfEmployee: formData.includeEpf ? Number(formData.epfEmployee || 0) : 0,

      includeBondSecurityMoney: formData.includeBondSecurityMoney,

      bondSecurityMoney: formData.includeBondSecurityMoney
        ? Number(formData.bondSecurityMoney || 0)
        : 0,

      includeTds: formData.includeTds,

      tds: formData.includeTds ? Number(formData.tds || 0) : 0,

      remarks: formData.remarks,
    };

    mutate(
      {
        empId: String(formData.empId),

        ...payload,
      },
      {
        onSuccess: () => {
          reset();
        },
      },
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
          Configure employee salary components & deductions
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          <div>
            <label className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 mb-1.5 tracking-widest">
              <User size={12} />
              Target Employee
            </label>

            <div className="relative">
              <select
                {...register("empId", {
                  required: "Employee is required",
                })}
                className="w-full appearance-none px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all cursor-pointer"
              >
                <option value="">Select Employee</option>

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

            {errors.empId && (
              <p className="mt-1 text-[10px] font-bold text-rose-500 uppercase">
                {errors.empId.message}
              </p>
            )}
          </div>

          <div>
            <label className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 mb-1.5 tracking-widest">
              <Wallet size={12} />
              Gross Salary
            </label>

            <input
              type="text"
              placeholder="0"
              {...register("grossSalary", {
                required: "Gross salary is required",

                valueAsNumber: true,

                min: {
                  value: 1,
                  message: "Must be greater than 0",
                },
              })}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
            />

            {errors.grossSalary && (
              <p className="mt-1 text-[10px] font-bold text-rose-500 uppercase">
                {errors.grossSalary.message}
              </p>
            )}
          </div>

          <div>
            <label className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 mb-1.5 tracking-widest">
              <IndianRupee size={12} />
              Basic Salary
            </label>

            <input
              type="text"
              placeholder="0"
              {...register("basic", {
                required: "Basic salary is required",

                valueAsNumber: true,

                min: {
                  value: 1,
                  message: "Basic salary must be greater than 0",
                },
              })}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
            />

            {errors.basic && (
              <p className="mt-1 text-[10px] font-bold text-rose-500 uppercase">
                {errors.basic.message}
              </p>
            )}
          </div>

          <div className="md:col-span-2 py-4 border-y border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(
              [
                ["includeHra", "Include HRA"],

                ["includeEpf", "Include EPF"],

                ["includeBondSecurityMoney", "Bond Security"],

                ["includeTds", "Include TDS"],
              ] as const
            ).map(([key, label]) => (
              <label
                key={key}
                className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-100 transition-colors"
              >
                <input
                  type="checkbox"
                  {...register(key)}
                  className="w-4 h-4 text-blue-600 border-slate-300 rounded-lg focus:ring-blue-500"
                />

                <span className="text-[11px] font-bold text-slate-600 uppercase tracking-tight">
                  {label}
                </span>
              </label>
            ))}
          </div>

          {includeHra && (
            <div>
              <label className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 mb-1.5 tracking-widest">
                <Landmark size={12} />
                HRA Amount
              </label>

              <input
                type="text"
                placeholder="0"
                {...register("hra", {
                  valueAsNumber: true,

                  min: {
                    value: 0,
                    message: "Cannot be negative",
                  },
                })}
                className="w-full px-4 py-2 bg-blue-50/50 border border-blue-100 rounded-lg text-sm font-bold text-blue-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          )}

          {includeEpf && (
            <div>
              <label className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 mb-1.5 tracking-widest">
                <ShieldCheck size={12} />
                EPF Employee
              </label>

              <input
                type="text"
                placeholder="0"
                {...register("epfEmployee", {
                  valueAsNumber: true,

                  min: {
                    value: 0,
                    message: "Cannot be negative",
                  },
                })}
                className="w-full px-4 py-2 bg-emerald-50/50 border border-emerald-100 rounded-lg text-sm font-bold text-emerald-700 outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          )}

          {/* Bond Security */}
          {includeBondSecurityMoney && (
            <div>
              <label className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 mb-1.5 tracking-widest">
                <BadgeIndianRupee size={12} />
                Bond Security
              </label>

              <input
                type="text"
                placeholder="0"
                {...register("bondSecurityMoney", {
                  valueAsNumber: true,

                  min: {
                    value: 0,
                    message: "Cannot be negative",
                  },
                })}
                className="w-full px-4 py-2 bg-amber-50/50 border border-amber-100 rounded-lg text-sm font-bold text-amber-700 outline-none focus:ring-2 focus:ring-amber-500"
              />

              {!(Number(bondSecurityMoneyValue) > 0) && (
                <p className="text-[11px] font-medium text-amber-700 leading-relaxed mt-1.5">
                  No amount entered — <strong>10% of Gross Salary</strong>
                  {Number(grossSalaryValue) > 0 && (
                    <> (₹{(Number(grossSalaryValue) * 0.1).toFixed(2)})</>
                  )}{" "}
                  will be deducted automatically.
                </p>
              )}
            </div>
          )}

          {includeTds && (
            <div>
              <label className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 mb-1.5 tracking-widest">
                <BadgeIndianRupee size={12} />
                TDS
              </label>

              <input
                type="text"
                placeholder="0"
                {...register("tds", {
                  valueAsNumber: true,

                  min: {
                    value: 0,
                    message: "Cannot be negative",
                  },
                })}
                className="w-full px-4 py-2 bg-rose-50/50 border border-rose-100 rounded-lg text-sm font-bold text-rose-700 outline-none focus:ring-2 focus:ring-rose-500"
              />

              {!(Number(tdsValue) > 0) && (
                <p className="text-[11px] font-medium text-rose-700 leading-relaxed mt-1.5">
                  No amount entered — <strong>10% of Basic Salary</strong>
                  {Number(basicValue) > 0 && (
                    <> (₹{(Number(basicValue) * 0.1).toFixed(2)})</>
                  )}{" "}
                  will be deducted automatically.
                </p>
              )}
            </div>
          )}

          <div className="md:col-span-2">
            <label className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 mb-1.5 tracking-widest">
              <MessageSquare size={12} />
              Remarks
            </label>

            <textarea
              rows={3}
              {...register("remarks")}
              placeholder="Salary remarks..."
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 placeholder:text-slate-300"
            />
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-400">
            <ShieldCheck size={16} />

            <p className="text-[10px] font-bold uppercase tracking-widest">
              Encrypted Structure Storage
            </p>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className={`w-full md:w-auto px-10 py-3 rounded-lg text-xs font-semibold uppercase tracking-wide text-white shadow-md transition-all active:scale-95 ${
              isPending ? "bg-slate-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {isPending ? (
              "Saving..."
            ) : (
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

export default CreateSalaryStructureV2;
