import { useForm } from "react-hook-form";
import { useApplyLeaves, useGetMyleaveBalance } from "@/hooks/useLeave";
import { useSelfEmpDetails } from "@/hooks/useEmp";
import { useEmpActiveList } from "@/hooks/useEmployees";
import { useAuthStore } from "@/components/store/auth.store";
import { hasRole } from "@/utils/roleAccess";
import { useState } from "react";
import { FileSignature, Info, SendHorizontal, Wallet } from "lucide-react";

type FormValues = {
  leaveType: string;
  startDate: string;
  endDate: string;
  halfDayPeriod?: string;
  reason: string;
};

const LEAVE_TYPES = [
  "SICK_LEAVE",
  "PLANNED_LEAVE",
  "UNPLANNED_LEAVE",
  "CASUAL_LEAVE",
  "MATERNITY_LEAVE",
  "PATERNITY_LEAVE",
  "COMPENSATORY_OFF",
  "WORK_FROM_HOME",
  "HALF_DAY_LEAVE",
  "HALF_DAY_SICK_LEAVE",
  "HALF_DAY_UNPLANNED_LEAVE",
  "HALF_DAY_PLANNED_LEAVE",
  "HALF_DAY_WORK_FROM_HOME",
  "EVENT",
  "OPTIONAL_LEAVE",
] as const;

const formatLabel = (value: string) =>
  value
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());

const HALF_DAY_TYPES = [
  "HALF_DAY_LEAVE",
  "HALF_DAY_SICK_LEAVE",
  "HALF_DAY_UNPLANNED_LEAVE",
  "HALF_DAY_PLANNED_LEAVE",
  "HALF_DAY_WORK_FROM_HOME",
];

const fieldCls =
  "w-full h-10 px-3 rounded-lg border border-slate-300 text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";
const labelCls =
  "flex items-center gap-1.5 text-xs font-medium text-slate-600 mb-1.5";
const errCls = "mt-1 text-[11px] font-medium text-rose-600";

const getMinDate = () =>
  new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];

const CreateLeave = () => {
  const { mutate: applyLeave, isPending } = useApplyLeaves();
  const { data: emp } = useSelfEmpDetails();

  const isSuperAdmin = hasRole(
    (useAuthStore((s) => s.user?.roles) ?? []) as any,
    ["SUPER_ADMIN"],
  );
  const { data: empListData } = useEmpActiveList();
  const employees: any[] = isSuperAdmin
    ? (empListData?.data ?? empListData ?? [])
    : [];
  const [targetEmpId, setTargetEmpId] = useState<number | null>(null);

  const empId = targetEmpId ?? emp?.employee?.id;
  const { data: balanceData, isLoading: balanceLoading } =
    useGetMyleaveBalance(empId);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>();

  const selectedLeaveType = watch("leaveType");
  const halfDayPeriod = watch("halfDayPeriod");
  const isHalfDay = HALF_DAY_TYPES.includes(selectedLeaveType as any);
  const isOptionalLeave = selectedLeaveType === "OPTIONAL_LEAVE";
  // Optional leave can only be applied for a single optional-holiday date —
  // same one-date-field UX as half-day types.
  const isSingleDay = isHalfDay || isOptionalLeave;

  const onSubmit = (data: FormValues) => {
    if (!empId) return;
    if (!isSingleDay && new Date(data.endDate) < new Date(data.startDate)) {
      alert("End date cannot be before start date");
      return;
    }
    const payload: Record<string, unknown> = {
      employeeId: empId,
      ...data,
      endDate: isSingleDay ? data.startDate : data.endDate,
    };
    if (!isHalfDay) {
      delete payload.halfDayPeriod;
    }
    applyLeave(payload);
    reset();
    setTargetEmpId(null);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <FileSignature size={18} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Request time off
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Apply for a leave against your balance
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
              <Wallet size={14} />
            </div>
            <div>
              <p className="text-[11px] font-medium text-slate-400 leading-none">
                Balance
              </p>
              <p className="text-sm font-bold leading-none mt-1">
                {balanceLoading ? (
                  "…"
                ) : (
                  <>
                    <span
                      className={
                        Number(balanceData?.totalLeave || 0) < 0
                          ? "text-rose-600"
                          : "text-slate-900"
                      }
                    >
                      {Number(balanceData?.totalLeave || 0)}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium ml-1">
                      days
                    </span>
                  </>
                )}
              </p>
            </div>
          </div>

          <div className="h-8 w-px bg-slate-200" />

          <div className="flex items-center gap-4">
            <div>
              <p className="text-[11px] font-medium text-slate-400 leading-none">
                Optional
              </p>
              <p className="text-xs font-bold text-violet-700 mt-1">
                {balanceLoading
                  ? "…"
                  : Number(balanceData?.optionalLeave || 0)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="p-4 space-y-4">
        {isSuperAdmin && (
          <div>
            <label className={labelCls}>Apply for employee</label>
            <select
              value={targetEmpId ?? ""}
              onChange={(e) =>
                setTargetEmpId(e.target.value ? Number(e.target.value) : null)
              }
              className={`${fieldCls} cursor-pointer`}
            >
              <option value="">Myself</option>
              {employees.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.user?.fullName} ({e.employeeCode ?? `#${e.id}`})
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className={labelCls}>Leave category</label>
          <select
            {...register("leaveType", {
              required: "Please select a leave type",
            })}
            className={`${fieldCls} cursor-pointer`}
          >
            <option value="">Choose an option</option>
            {LEAVE_TYPES.map((type) => (
              <option key={type} value={type}>
                {formatLabel(type)}
              </option>
            ))}
          </select>
          {errors.leaveType && (
            <p className={errCls}>{errors.leaveType.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label className={labelCls}>
              {isSingleDay ? "Selected date" : "Start date"}
            </label>
            <input
              type="date"
              min={isSuperAdmin ? undefined : getMinDate()}
              onClick={(e) => {
                (e.currentTarget as HTMLInputElement).showPicker?.();
              }}
              {...register("startDate", { required: "Start date is required" })}
              className={`${fieldCls} cursor-pointer`}
            />
            {errors.startDate && (
              <p className={errCls}>{errors.startDate.message}</p>
            )}
          </div>

          <div className="flex flex-col justify-end">
            {!isSingleDay ? (
              <>
                <label className={labelCls}>End date</label>
                <input
                  type="date"
                  min={isSuperAdmin ? undefined : getMinDate()}
                  onClick={(e) => {
                    (e.currentTarget as HTMLInputElement).showPicker?.();
                  }}
                  {...register("endDate", { required: "End date is required" })}
                  className={`${fieldCls} cursor-pointer`}
                />
                {errors.endDate && (
                  <p className={errCls}>{errors.endDate.message}</p>
                )}
              </>
            ) : isHalfDay ? (
              <>
                <input
                  type="hidden"
                  {...register("halfDayPeriod", {
                    validate: (value) =>
                      !isHalfDay ||
                      !!value ||
                      "Select first half or second half",
                  })}
                />
                <div className="grid grid-cols-2 gap-2 h-10">
                  <button
                    type="button"
                    onClick={() =>
                      setValue("halfDayPeriod", "FIRST_HALF", {
                        shouldValidate: true,
                      })
                    }
                    className={`rounded-lg border text-sm font-medium transition cursor-pointer ${
                      halfDayPeriod === "FIRST_HALF"
                        ? "bg-blue-600 border-blue-600 text-white"
                        : "border-slate-300 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    1st half
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setValue("halfDayPeriod", "SECOND_HALF", {
                        shouldValidate: true,
                      })
                    }
                    className={`rounded-lg border text-sm font-medium transition cursor-pointer ${
                      halfDayPeriod === "SECOND_HALF"
                        ? "bg-blue-600 border-blue-600 text-white"
                        : "border-slate-300 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    2nd half
                  </button>
                </div>
                {errors.halfDayPeriod && (
                  <p className={errCls}>{errors.halfDayPeriod.message}</p>
                )}
              </>
            ) : (
              <div className="flex items-center gap-2 h-10 px-3 bg-blue-50 border border-blue-100 rounded-lg">
                <Info size={15} className="text-blue-500 shrink-0" />
                <p className="text-xs font-medium text-blue-700">
                  Must be an optional holiday · up to 2 per year
                </p>
              </div>
            )}
          </div>
        </div>

        <div>
          <label className={labelCls}>Reason for absence</label>
          <textarea
            {...register("reason", { required: "Reason is required" })}
            rows={4}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 placeholder:text-slate-400 resize-none"
            placeholder="Briefly explain your leave…"
          />
          {errors.reason && <p className={errCls}>{errors.reason.message}</p>}
        </div>

        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            type="submit"
            disabled={isPending || !empId || balanceLoading}
            className="inline-flex items-center gap-2 px-5 h-10 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition cursor-pointer"
          >
            {isPending ? (
              "Submitting…"
            ) : (
              <>
                Apply leave <SendHorizontal size={15} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateLeave;
