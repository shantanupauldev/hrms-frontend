import { useEffect, useMemo } from "react";
import { useForm, SubmitHandler, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useUpdateEmployee } from "@/hooks/useClientHooks";
import { useGetalltemplate } from "@/hooks/useInternship";
import { useManagersList } from "@/hooks/useEmployees";
import { useShifts } from "@/hooks/useShifts";

const optionalDate = z
  .string()
  .optional()
  .transform((v) => (v === "" ? null : v));

const relievingDateSchema = optionalDate.refine(
  (v) => !v || new Date(v) <= new Date(new Date().toDateString()),
  { message: "Relieving date cannot be in the future" },
);

const UpdateEmpSchema = z.object({
  fullName: z.string().min(3, "Full name must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .optional()
    .transform((v) => (v === "" ? undefined : v))
    .refine((v) => !v || /^[0-9]{10}$/.test(v), {
      message: "Phone must be 10 digits",
    }),
  employeeCode: z.string(),
  department: z.string().optional(),
  designation: z.string().optional(),
  dateOfJoining: optionalDate,
  relievingDate: relievingDateSchema,
  dateOfBirthday: optionalDate,
  gender: z.enum(["Male", "Female", "Other"]).optional(),
  employeeType: z.enum([
    "PERMANENT",
    "CONTRACT",
    "INTERN",
    "PART TIME",
    "PROBATION",
  ]),
  employmentStatus: z.enum(["Active", "Inactive"]),
  internshipCourse: z.string().optional(),
  internshipStartDate: optionalDate,
  internshipEndDate: optionalDate,
  templateId: z.coerce.number().optional(), // Added for Update

  managerId: z
    .string()
    .optional()
    .transform((v) => (v && v.trim() !== "" ? Number(v) : undefined))
    .refine((v) => v === undefined || Number.isFinite(v), {
      message: "Invalid manager",
    }),

  shiftId: z
    .string()
    .optional()
    .transform((v) => (v && v.trim() !== "" ? Number(v) : undefined))
    .refine((v) => v === undefined || Number.isFinite(v), {
      message: "Invalid shift",
    }),

  officialEmail: z.string().optional(),
  location: z.string().optional(),
  place: z.string().optional(), // Added for Update
  bankName: z.string().optional(),
  bankAccount: z.string().optional(),
  pfId: z.string().optional(),
  panCard: z.string().optional(),
  aadharNo: z.string().optional(),
});

type UpdateEmpFormOutput = z.output<typeof UpdateEmpSchema>;
type UpdateEmpFormInput = z.input<typeof UpdateEmpSchema>;

const EditEmployeeModal = ({
  emp,
  onClose,
}: {
  emp: any;
  onClose: () => void;
}) => {
  const { mutate: updateEmp, isPending } = useUpdateEmployee();
  const { data: templates } = useGetalltemplate();
  const { data: managersData } = useManagersList();
  const managers: any[] = managersData?.data ?? managersData ?? [];
  const { data: shifts } = useShifts();

  const defaultValues = useMemo<UpdateEmpFormInput>(
    () => ({
      fullName: emp?.user?.fullName ?? "",
      email: emp?.user?.email ?? "",
      phone: emp?.user?.phone ?? "",
      employeeCode: emp?.employeeCode ?? "",
      department: emp?.department ?? "",
      designation: emp?.designation ?? "",
      dateOfJoining: emp?.dateOfJoining ?? "",
      relievingDate: emp?.relievingDate ?? "",
      dateOfBirthday: emp?.dateOfBirthday ?? "",
      gender: emp?.gender ?? "Male",
      employeeType: emp?.employeeType?.toUpperCase() ?? "PERMANENT",
      employmentStatus:
        emp?.employmentStatus === "Inactive" ? "Inactive" : "Active",

      internshipCourse: emp?.internshipCourse ?? "MCA",
      internshipStartDate: emp?.internshipStartDate ?? "",
      internshipEndDate: emp?.internshipEndDate ?? "",
      templateId: emp?.templateId ?? undefined,
      place: emp?.place ?? "",

      managerId: emp?.managerId ? String(emp.managerId) : "",
      shiftId: emp?.shiftId ? String(emp.shiftId) : "",

      officialEmail: emp?.officialEmail ?? "",
      location: emp?.location ?? "",
      bankName: emp?.bankName ?? "",
      bankAccount: emp?.bankAccount ?? "",
      pfId: emp?.pfId ?? "",
      panCard: emp?.panCard ?? "",
      aadharNo: emp?.aadharNo ? emp.aadharNo.slice(-4) : "",
    }),
    [emp],
  );

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<UpdateEmpFormInput, unknown, UpdateEmpFormOutput>({
    resolver: zodResolver(UpdateEmpSchema),
    defaultValues,
    mode: "onTouched",
  });

  const selectedType = useWatch({ control, name: "employeeType" });

  useEffect(() => {
    if (emp) reset(defaultValues);
  }, [emp, reset, defaultValues]);

  const onSubmit: SubmitHandler<UpdateEmpFormOutput> = (data) => {
    const payload: any = {
      ...data,
      aadharNo: data.aadharNo ? `XXXX-XXXX-${data.aadharNo}` : undefined,
    };

    delete payload.employeeCode;
    if (!payload.managerId) delete payload.managerId;
    if (!payload.shiftId) delete payload.shiftId;
    if (payload.relievingDate === undefined) delete payload.relievingDate;

    // Clean up internship data if the type is changed from INTERN
    if (data.employeeType !== "INTERN") {
      delete payload.internshipCourse;
      delete payload.internshipStartDate;
      delete payload.internshipEndDate;
      delete payload.templateId;
    }

    updateEmp({ id: emp.id, payload }, { onSuccess: onClose });
  };

  const fieldCls =
    "w-full h-10 px-3 rounded-lg text-sm text-slate-800 bg-white border border-slate-300 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col h-full min-h-0"
    >
      <div className="p-4 overflow-y-auto flex-1 min-h-0 space-y-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-4">
              <Field label="Full Name" error={errors.fullName}>
                <input {...register("fullName")} className={fieldCls} />
              </Field>

              <Field label="Personal Email" error={errors.email}>
                <input {...register("email")} className={fieldCls} />
              </Field>

              <Field label="Phone" error={errors.phone}>
                <input {...register("phone")} className={fieldCls} />
              </Field>

              <Field label="Employee Code (Read Only)">
                <input
                  {...register("employeeCode")}
                  disabled
                  className={`${fieldCls} bg-slate-100 text-slate-400 font-mono`}
                />
              </Field>

              <Field label="Department">
                <input {...register("department")} className={fieldCls} />
              </Field>

              <Field label="Designation">
                <input {...register("designation")} className={fieldCls} />
              </Field>

              <Field label="Date of Joining">
                <input
                  type="date"
                  {...register("dateOfJoining")}
                  className={fieldCls}
                />
              </Field>

              <Field label="Relieving Date" error={errors.relievingDate}>
                <input
                  type="date"
                  max={new Date().toISOString().split("T")[0]}
                  {...register("relievingDate")}
                  className={`${fieldCls} text-rose-600`}
                />
              </Field>

              <Field label="Birth Date">
                <input
                  type="date"
                  {...register("dateOfBirthday")}
                  className={fieldCls}
                />
              </Field>

              <Field label="Gender" error={errors.gender}>
                <select
                  {...register("gender")}
                  className={`${fieldCls} cursor-pointer`}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </Field>

              <Field label="Employee Type">
                <select
                  {...register("employeeType")}
                  className={`${fieldCls} cursor-pointer`}
                >
                  <option value="PERMANENT">PERMANENT</option>
                  <option value="CONTRACT">CONTRACT</option>
                  <option value="INTERN">INTERN</option>
                  <option value="PART TIME">PART TIME</option>
                  <option value="PROBATION">PROBATION</option>
                </select>
              </Field>

              <Field label="Employment Status">
                <select
                  {...register("employmentStatus")}
                  className={`${fieldCls} cursor-pointer`}
                >
                  <option value="Active">ACTIVE</option>
                  <option value="Inactive">INACTIVE</option>
                </select>
              </Field>

              <Field label="Reporting Manager">
                <select
                  {...register("managerId")}
                  className={`${fieldCls} cursor-pointer`}
                >
                  <option value="">Select manager</option>
                  {managers.map((mgr: any) => (
                    <option key={mgr.id} value={mgr.id}>
                      #{mgr.id} — {mgr.user?.fullName ?? mgr.fullName ?? mgr.name}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Shift">
                <select
                  {...register("shiftId")}
                  className={`${fieldCls} cursor-pointer`}
                >
                  <option value="">Default shift</option>
                  {(shifts ?? []).map((shift) => (
                    <option key={shift.id} value={shift.id}>
                      {shift.name}
                    </option>
                  ))}
                </select>
              </Field>
        </div>

        {selectedType === "INTERN" && (
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-top-2">
            <div className="px-4 py-3 border-b border-slate-100">
              <h4 className="text-sm font-semibold text-slate-900">
                Internship Track
              </h4>
            </div>
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-4">
              <Field label="Course">
                <input {...register("internshipCourse")} className={fieldCls} placeholder="MCA" />
              </Field>
              <Field label="Start Date">
                <input type="date" {...register("internshipStartDate")} className={fieldCls} />
              </Field>
              <Field label="End Date">
                <input type="date" {...register("internshipEndDate")} className={fieldCls} />
              </Field>
              <Field label="Place of Internship">
                <input {...register("place")} className={fieldCls} placeholder="Noida" />
              </Field>
              <Field label="Certificate Template">
                <select {...register("templateId")} className={`${fieldCls} cursor-pointer`}>
                  <option value="">Select Template</option>
                  {templates?.map((tpl: any) => (
                    <option key={tpl.id} value={tpl.id}>{tpl.name}</option>
                  ))}
                </select>
              </Field>
            </div>
          </div>
        )}
      </div>

      <div className="shrink-0 border-t border-slate-200 bg-white px-4 py-3 flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="px-4 h-10 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="px-5 h-10 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm disabled:opacity-50 transition active:scale-[0.99] cursor-pointer"
        >
          {isPending ? "Saving…" : "Update"}
        </button>
      </div>
    </form>
  );
};

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: any;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-slate-600">{label}</label>
      {children}
      {error && (
        <p className="text-[11px] font-medium text-rose-600 mt-0.5">
          {error.message}
        </p>
      )}
    </div>
  );
}

export default EditEmployeeModal;
