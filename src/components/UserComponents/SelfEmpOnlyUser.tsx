import Spinner from "../ui/Spinner";
import ErrorState from "../ui/ErrorState";
import { useSelfEmpDetails } from "@/hooks/useEmp";
import {
  Mail,
  Phone,
  Briefcase,
  ShieldCheck,
  Banknote,
  Calendar,
  Clock,
  Building2,
} from "lucide-react";
import ProfileImage from "../Constants/ProfileImage";

const RoleColors: Record<string, string> = {
  SUPER_ADMIN: "bg-rose-50 text-rose-600 border-rose-100",
  ADMIN: "bg-amber-50 text-amber-600 border-amber-100",
  HR: "bg-blue-50 text-blue-600 border-blue-100",
  MANAGER: "bg-indigo-50 text-indigo-600 border-indigo-100",
  EMPLOYEE: "bg-emerald-50 text-emerald-600 border-emerald-100",
};

const SelfEmpOnlyUser = () => {
  const { data, isLoading, isError } = useSelfEmpDetails();

  if (isLoading) return <Spinner />;
  if (isError || !data) return <ErrorState />;

  const { user, employee, roles } = data;

  return (
    <div className="max-w-5xl space-y-4">
      <div className="relative bg-white border border-slate-200 rounded-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-500">
        <div className="h-20 bg-gradient-to-r from-blue-600 to-indigo-600" />
        <div className="px-4 pb-5 -mt-10 flex flex-col sm:flex-row sm:items-end gap-4">
          <div className="border-4 border-white rounded-full shrink-0">
            <ProfileImage variant="circle" editable />
          </div>
          <div className="pb-1 min-w-0 flex-1 sm:mt-12">
            <h1 className="text-xl font-bold text-slate-900">
              {user.fullName}
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">
              {employee.designation} · {employee.employeeCode}
            </p>
            <div className="flex flex-wrap items-center gap-1.5 mt-2">
              {roles?.map((role: string) => (
                <span
                  key={role}
                  className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide border ${
                    RoleColors[role] ??
                    "bg-slate-50 text-slate-500 border-slate-200"
                  }`}
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="flex items-center gap-1.5 text-sm text-slate-500">
              <Mail size={13} className="text-slate-400" /> {user.email}
            </span>
            <span className="flex items-center gap-1.5 text-sm text-slate-500">
              <Phone size={13} className="text-slate-400" />{" "}
              {employee.user.phone || "—"}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Section icon={<Briefcase size={16} />} title="Position info" delay="80ms">
          <Detail label="Department" value={employee.department} />
          <Detail label="Employee type" value={employee.employeeType} />
          <Detail label="Location" value={employee.location} />
          <Detail
            label="Status"
            value={
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-emerald-50 text-emerald-600 border border-emerald-100">
                {employee.employmentStatus}
              </span>
            }
          />
        </Section>

        <Section icon={<Calendar size={16} />} title="Key dates" delay="120ms">
          <Detail label="Joining date" value={employee.dateOfJoining} />
          <Detail label="Birthday" value={employee.dateOfBirthday} />
          {employee.relievingDate && (
            <Detail label="Relieving date" value={employee.relievingDate} />
          )}
        </Section>

        <Section
          icon={<ShieldCheck size={16} />}
          title="Personal details"
          delay="160ms"
        >
          <Detail label="Blood group" value={employee.user.bloodGroup} />
          <Detail label="Residence" value={employee.user.address} />
        </Section>

        <Section
          icon={<Building2 size={16} />}
          title="Office details"
          delay="200ms"
        >
          <Detail label="Official email" value={employee.officialEmail} />
        </Section>

        <div className="md:col-span-2">
          <Section
            icon={<Banknote size={16} />}
            title="Banking & compliance"
            delay="240ms"
            grid
          >
            <Detail label="Bank name" value={employee.bankName} />
            <Detail label="Bank account" value={employee.bankAccount} />
            <Detail label="PF ID" value={employee.pfId} />
            <Detail label="PAN card" value={employee.panCard} />
          </Section>
        </div>
      </div>

      <div className="flex items-center gap-2.5 p-3 bg-blue-50 border border-blue-100 rounded-lg">
        <ShieldCheck size={16} className="text-blue-500 shrink-0" />
        <p className="text-xs font-medium text-blue-700">
          Aadhaar number is redacted (XXXX XXXX XXXX) — protected by system
          privacy settings
        </p>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-2 px-1 text-xs text-slate-400">
        <span className="flex items-center gap-1.5">
          <Clock size={13} />
          Profile created {new Date(employee.createdAt).toLocaleDateString()}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock size={13} />
          Last updated {new Date(employee.user.updatedAt).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
};

const Section = ({
  icon,
  title,
  delay,
  grid,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  delay?: string;
  grid?: boolean;
  children: React.ReactNode;
}) => (
  <section
    className="bg-white border border-slate-200 rounded-xl overflow-hidden h-full animate-in fade-in slide-in-from-bottom-2 duration-500 hover:border-slate-300 transition-colors"
    style={{ animationDelay: delay }}
  >
    <div className="p-4 border-b border-slate-100 flex items-center gap-2.5">
      <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
        {icon}
      </div>
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
    </div>
    <div className={grid ? "p-4 grid grid-cols-1 md:grid-cols-2 gap-x-6" : "p-4"}>
      {children}
    </div>
  </section>
);

const Detail = ({ label, value }: { label: string; value: any }) => (
  <div className="flex justify-between items-center gap-3 py-2.5 border-b border-slate-100 last:border-none">
    <span className="text-xs font-medium text-slate-500 shrink-0">
      {label}
    </span>
    <span className="text-sm font-medium text-slate-800 text-right truncate">
      {value || "—"}
    </span>
  </div>
);

export default SelfEmpOnlyUser;
