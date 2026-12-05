import { getRouteApi } from "@tanstack/react-router";
import Spinner from "../ui/Spinner";
import ErrorState from "../ui/ErrorState";
import { useEmpById } from "@/hooks/useEmployees";
import {
  User,
  Briefcase,
  Landmark,
  Building2,
  UserCheck,
  ArrowLeft,
} from "lucide-react";

const routeApi = getRouteApi("/_pathlessUser/emp/$empId");

const EmpById = () => {
  const empId = routeApi.useLoaderData();
  const { data, isLoading, isError } = useEmpById(empId);

  if (isLoading) return <Spinner />;

  if (isError || !data) return <ErrorState />;

  const { user, manager } = data;
  const initials = user?.fullName
    ?.split(" ")
    .map((p: string) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="max-w-5xl space-y-4">
      <button
        type="button"
        onClick={() => window.history.back()}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors cursor-pointer"
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div className="relative bg-white border border-slate-200 rounded-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-500">
        <div className="h-20 bg-gradient-to-r from-blue-600 to-indigo-600" />
        <div className="px-4 pb-5 -mt-10 flex flex-col sm:flex-row sm:items-end gap-4">
          <div className="h-20 w-20 rounded-full bg-blue-100 text-blue-700 border-4 border-white flex items-center justify-center text-xl font-bold shrink-0">
            {initials || <User size={28} />}
          </div>
          <div className="pb-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl font-bold text-slate-900">
                {user.fullName}
              </h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-emerald-50 text-emerald-600 border border-emerald-100">
                {data.employmentStatus}
              </span>
            </div>
            <p className="text-sm text-slate-500 mt-0.5">
              {data.designation} · {data.department}
            </p>
            <p className="text-xs text-slate-400 mt-0.5">
              {data.employeeCode}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Section
          icon={<User size={16} />}
          title="Personal details"
          delay="80ms"
        >
          <Detail label="Email" value={user.email} />
          <Detail label="Phone" value={user.phone} />
          <Detail label="Date of birth" value={data.dateOfBirthday} />
          <Detail label="Roles" value={user.roles?.join(", ")} />
        </Section>

        <Section
          icon={<Briefcase size={16} />}
          title="Employment details"
          delay="120ms"
        >
          <Detail label="Department" value={data.department} />
          <Detail label="Designation" value={data.designation} />
          <Detail label="Date of joining" value={data.dateOfJoining} />
          <Detail
            label="Status"
            value={
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-emerald-50 text-emerald-600 border border-emerald-100">
                {data.employmentStatus}
              </span>
            }
          />
        </Section>

        <Section
          icon={<Landmark size={16} />}
          title="Banking & compliance"
          delay="160ms"
        >
          <Detail label="Bank name" value={data.bankName} />
          <Detail label="Bank account" value={data.bankAccount} />
          <Detail label="PF ID" value={data.pfId} />
          <Detail label="PAN card" value={data.panCard} />
          <Detail label="Aadhaar" value={data.aadharNo} />
        </Section>

        <Section
          icon={<Building2 size={16} />}
          title="Office details"
          delay="200ms"
        >
          <Detail label="Official email" value={data.officialEmail} />
          <Detail label="Location" value={data.location} />
          <Detail label="Employee type" value={data.employeeType} />
        </Section>

        {manager && (
          <div className="md:col-span-2">
            <Section
              icon={<UserCheck size={16} />}
              title="Reporting manager"
              delay="240ms"
              grid
            >
              <Detail label="Manager name" value={manager.user.fullName} />
              <Detail label="Designation" value={manager.designation} />
              <Detail label="Department" value={manager.department} />
              <Detail label="Official email" value={manager.user.email} />
            </Section>
          </div>
        )}
      </div>

      <p className="text-xs text-slate-400 px-1">
        Record created on {new Date(data.createdAt).toLocaleDateString()}
      </p>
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
    <div
      className={
        grid
          ? "p-4 grid grid-cols-1 md:grid-cols-2 gap-x-6"
          : "p-4"
      }
    >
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

export default EmpById;
