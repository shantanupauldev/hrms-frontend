import React from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { User, Briefcase, Landmark, GraduationCap } from "lucide-react";
import { useCreateEmployee, useManagersList } from "@/hooks/useEmployees";
import { useGetalltemplate } from "@/hooks/useInternship";
import { useShifts } from "@/hooks/useShifts";

const CreateEmpSchema = z.object({
  fullName: z.string().min(3, "Full name must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .optional()
    .refine((v) => !v || /^[0-9]{10}$/.test(v), {
      message: "Phone must be 10 digits",
    }),
  employeeCode: z
    .string()
    .min(2, "Employee code is required")
    .refine((v) => /^[A-Za-z0-9-_.]+$/.test(v), {
      message: "Invalid employee code format",
    }),
  department: z.string().optional(),
  designation: z.string().optional(),
  dateOfJoining: z.string().optional(),
  dateOfBirthday: z.string().optional(),
  gender: z.enum(["Male", "Female", "Other"]),
  employeeType: z.enum([
    "PERMANENT",
    "CONTRACT",
    "INTERN",
    "PART TIME",
    "PROBATION",
  ]),

  internshipStartDate: z.string().optional(),
  internshipEndDate: z.string().optional(),
  internshipCourse: z.string().optional(), // Added internshipCourse
  templateId: z.coerce.number().optional(),

  officialEmail: z.string().optional(),
  location: z.string().optional(),
  place: z.string().optional(),
  bankName: z.string().optional(),
  bankAccount: z
    .string()
    .optional()
    .refine((v) => !v || /^[0-9]{8,18}$/.test(v), {
      message: "Bank account must be 8–18 digits",
    }),
  pfId: z.string().optional(),
  panCard: z
    .string()
    .optional()
    .refine((v) => !v || /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(v), {
      message: "PAN format: ABCDE1234F",
    }),
  aadharNo: z
    .string()
    .optional()
    .refine((v) => !v || /^[0-9]{4}$/.test(v), {
      message: "Enter last 4 digits only",
    }),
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
});

type CreateEmpFormInput = z.input<typeof CreateEmpSchema>;
type CreateEmpForm = z.output<typeof CreateEmpSchema>;

const CreateEmp = ({ onSuccess }: { onSuccess?: () => void } = {}) => {
  const { mutate: createEmp, isPending } = useCreateEmployee();
  const { data: managersData } = useManagersList();
  const managers: any[] = managersData?.data ?? managersData ?? [];
  const { data: templates } = useGetalltemplate();
  const { data: shifts } = useShifts();

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<CreateEmpFormInput, unknown, CreateEmpForm>({
    resolver: zodResolver(CreateEmpSchema),
    defaultValues: {
      employeeType: "PERMANENT",
      gender: "Male",
      managerId: undefined,
      internshipCourse: "",
      templateId: undefined,
    },
    mode: "onTouched",
  });

  const selectedType = useWatch({ control, name: "employeeType" });

  const onSubmit = (data: CreateEmpForm) => {
    const payload: any = {
      ...data,
      aadharNo: data.aadharNo ? `XXXX-XXXX-${data.aadharNo}` : undefined,
    };
    if (!payload.managerId) delete payload.managerId;
    if (!payload.shiftId) delete payload.shiftId;
    // Clean up all internship-related fields if not an intern
    if (data.employeeType !== "INTERN") {
      delete payload.internshipStartDate;
      delete payload.internshipEndDate;
      delete payload.internshipCourse;
      delete payload.place;
      delete payload.templateId;
    }

    createEmp(payload, {
      onSuccess: () => {
        reset();
        onSuccess?.();
      },
    });
  };

  const selectClass =
    "w-full h-10 px-3 rounded-lg border border-slate-300 text-sm text-slate-800 outline-none transition cursor-pointer bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col h-full min-h-0"
    >
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <FormCard
          title="Identity & Contact"
          icon={<User className="text-blue-600" size={20} />}
        >
          <Input
            label="Full Name"
            name="fullName"
            register={register}
            error={errors.fullName}
            placeholder="Ex: Rahul Sharma"
          />
          <Input
            label="Email"
            name="email"
            type="email"
            register={register}
            error={errors.email}
            placeholder="rahul@company.com"
          />
          <Input
            label="Personal Email"
            name="officialEmail"
            type="email"
            register={register}
            placeholder="rahul@example.com"
          />
          <Input
            label="Phone Number"
            name="phone"
            register={register}
            error={errors.phone}
            placeholder="10-digit mobile"
          />
          <Input
            label="Date of Birth"
            name="dateOfBirthday"
            type="date"
            register={register}
          />
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">
              Gender
            </label>
            <select className={selectClass} {...register("gender")}>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <Input
            label="Location"
            name="location"
            register={register}
            placeholder="City, State"
          />
        </FormCard>

        <FormCard
          title="Employment Details"
          icon={<Briefcase className="text-blue-600" size={20} />}
        >
          <Input
            label="Employee Code"
            name="employeeCode"
            register={register}
            error={errors.employeeCode}
            placeholder="EMP-101"
          />
          <Input
            label="Department"
            name="department"
            register={register}
            placeholder="e.g. Sales, Tech"
          />
          <Input
            label="Designation"
            name="designation"
            register={register}
            placeholder="e.g. Senior Manager"
          />
          <Input
            label="Date of Joining"
            name="dateOfJoining"
            type="date"
            register={register}
          />

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">
              Employee Type
            </label>
            <select className={selectClass} {...register("employeeType")}>
              <option value="PERMANENT">PERMANENT</option>
              <option value="CONTRACT">CONTRACT</option>
              <option value="INTERN">INTERN</option>
              <option value="PART TIME">PART TIME</option>
              <option value="PROBATION">PROBATION</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">
              Reporting Manager
            </label>
            <select className={selectClass} {...register("managerId")}>
              <option value="">Select manager</option>
              {managers.map((mgr: any) => (
                <option key={mgr.id} value={mgr.id}>
                  #{mgr.id} — {mgr.user?.fullName ?? mgr.fullName ?? mgr.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">
              Shift
            </label>
            <select className={selectClass} {...register("shiftId")}>
              <option value="">Default shift</option>
              {(shifts ?? []).map((shift) => (
                <option key={shift.id} value={shift.id}>
                  {shift.name}
                </option>
              ))}
            </select>
          </div>
        </FormCard>

        {selectedType === "INTERN" && (
          <div className="animate-in fade-in slide-in-from-top-2 duration-300">
            <FormCard
              title="Internship Timeline"
              icon={<GraduationCap className="text-blue-600" size={20} />}
            >
              <Input
                label="Internship Start Date"
                name="internshipStartDate"
                type="date"
                register={register}
              />
              <Input
                label="Internship End Date"
                name="internshipEndDate"
                type="date"
                register={register}
              />
              <Input
                label="Course"
                name="internshipCourse"
                register={register}
                placeholder="e.g. MCA, B.Tech"
              />
              <Input
                label="Place of internship"
                name="place"
                register={register}
                placeholder="Ex: Noida"
              />

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">
                  Certificate Template
                </label>
                <select className={selectClass} {...register("templateId")}>
                  <option value="">Select Template</option>
                  {Array.isArray(templates) &&
                    templates.map((tpl: any) => (
                      <option key={tpl.id} value={tpl.id}>
                        {tpl.name} ({tpl.course})
                      </option>
                    ))}
                </select>
              </div>
            </FormCard>
          </div>
        )}

        <FormCard
          title="Bank & Government ID Details"
          icon={<Landmark className="text-blue-600" size={20} />}
        >
          <Input
            label="Bank Name"
            name="bankName"
            register={register}
            placeholder="e.g. HDFC Bank"
          />
          <Input
            label="Bank Account Number"
            name="bankAccount"
            register={register}
            error={errors.bankAccount}
            placeholder="8-18 digits"
          />
          <Input
            label="PF ID"
            name="pfId"
            register={register}
            placeholder="PF Number"
          />
          <Input
            label="PAN Card Number"
            name="panCard"
            register={register}
            error={errors.panCard}
            placeholder="ABCDE1234F"
          />
          <Input
            label="Aadhar (Last 4 Digits)"
            name="aadharNo"
            register={register}
            error={errors.aadharNo}
            placeholder="1234"
          />
        </FormCard>
      </div>

      <div className="shrink-0 border-t border-slate-200 bg-white px-4 py-3 flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="px-4 h-10 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition cursor-pointer"
        >
          Clear form
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="px-5 h-10 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm disabled:opacity-50 transition active:scale-[0.99] cursor-pointer"
        >
          {isPending ? "Creating…" : "Confirm & create"}
        </button>
      </div>
    </form>
  );
};

function FormCard({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-2">
        {icon}
        <h3 className="font-semibold text-slate-900 text-sm">{title}</h3>
      </div>
      <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-4">
        {children}
      </div>
    </div>
  );
}

function Input({
  label,
  name,
  register,
  error,
  type = "text",
  placeholder,
}: any) {
  // Only force-uppercase the fields where it's an actual format requirement.
  const shouldUppercase = name === "employeeCode" || name === "panCard";
  const isPhone = name === "phone";

  const handleInput = (e: React.InputEvent<HTMLInputElement>) => {
    const target = e.currentTarget;
    if (isPhone) target.value = target.value.replace(/\D/g, "").slice(0, 10);
    else if (shouldUppercase) target.value = target.value.toUpperCase();
  };

  const handlePhoneKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (
      e.ctrlKey ||
      e.metaKey ||
      e.key.length > 1 ||
      /[0-9]/.test(e.key)
    ) {
      return;
    }
    e.preventDefault();
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-slate-600">{label}</label>
      <input
        type={type}
        {...register(name)}
        onInput={handleInput}
        onKeyDown={isPhone ? handlePhoneKeyDown : undefined}
        inputMode={isPhone ? "numeric" : undefined}
        placeholder={placeholder}
        className={`w-full h-10 px-3 rounded-lg text-sm text-slate-800 bg-white border outline-none transition focus:ring-2 ${
          error
            ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20"
            : "border-slate-300 focus:border-blue-500 focus:ring-blue-500/20"
        }`}
      />
      {error && (
        <p className="text-[11px] font-medium text-rose-600 mt-0.5">
          {error.message}
        </p>
      )}
    </div>
  );
}

export default CreateEmp;
