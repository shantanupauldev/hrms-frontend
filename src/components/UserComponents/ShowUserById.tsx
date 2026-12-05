import { getRouteApi } from "@tanstack/react-router";
import Spinner from "../ui/Spinner";
import ErrorState from "../ui/ErrorState";
import { useUserById } from "@/hooks/useEmp";
import {
  Mail,
  Phone,
  Heart,
  MapPin,
  ShieldCheck,
  ArrowLeft,
  Calendar,
  Clock,
} from "lucide-react";

const routeApi = getRouteApi("/_pathlessUser/users/$usersId");

const RoleColors: Record<string, string> = {
  SUPER_ADMIN: "bg-rose-50 text-rose-600 border-rose-100",
  ADMIN: "bg-amber-50 text-amber-600 border-amber-100",
  HR: "bg-blue-50 text-blue-600 border-blue-100",
  MANAGER: "bg-indigo-50 text-indigo-600 border-indigo-100",
  EMPLOYEE: "bg-emerald-50 text-emerald-600 border-emerald-100",
};

const ShowUserById = () => {
  const id = routeApi.useLoaderData();
  const { data, isLoading, isError } = useUserById(id);

  if (isLoading) return <Spinner />;

  if (isError || !data) return <ErrorState />;

  const {
    fullName,
    email,
    phone,
    roles,
    address,
    fatherName,
    motherName,
    bloodGroup,
    emergencyPhone,
    createdAt,
    updatedAt,
  } = data;

  const initials = fullName
    ?.split(" ")
    .map((p: string) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="max-w-5xl space-y-4">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} /> Back
        </button>
        <span className="text-xs text-slate-400">
          User ID: <span className="font-mono text-slate-600">#{id}</span>
        </span>
      </div>

      <div className="relative bg-white border border-slate-200 rounded-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-500">
        <div className="h-20 bg-gradient-to-r from-blue-600 to-indigo-600" />
        <div className="px-4 pb-5 -mt-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 text-center sm:text-left">
            <div className="h-20 w-20 rounded-full bg-blue-100 text-blue-700 border-4 border-white flex items-center justify-center text-xl font-bold shrink-0">
              {initials}
            </div>
            <div className="pb-1">
              <h1 className="text-xl font-bold text-slate-900">{fullName}</h1>
              <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 mt-2">
                {roles.map((role: string) => (
                  <span
                    key={role}
                    className={`px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide rounded-full border ${
                      RoleColors[role] ||
                      "bg-slate-100 border-slate-200 text-slate-500"
                    }`}
                  >
                    {role.replace(/_/g, " ")}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 w-full md:w-auto pb-1">
            <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 px-3 py-2 border border-slate-200 rounded-lg">
              <Mail size={14} className="text-blue-500 shrink-0" /> {email}
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 px-3 py-2 border border-slate-200 rounded-lg">
              <Phone size={14} className="text-emerald-500 shrink-0" /> {phone}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Section
          icon={<ShieldCheck size={16} />}
          title="Personal identification"
          delay="80ms"
        >
          <InfoItem label="Father's name" value={fatherName} />
          <InfoItem label="Mother's name" value={motherName} />
          <div className="flex items-center justify-between pt-2.5 border-t border-slate-100">
            <span className="text-xs font-medium text-slate-500">
              Blood group
            </span>
            <span className="flex items-center gap-1.5 px-2.5 py-0.5 bg-rose-50 text-rose-600 rounded-full border border-rose-100 text-[10px] font-semibold uppercase tracking-wide">
              <Heart size={11} fill="currentColor" /> {bloodGroup || "N/A"}
            </span>
          </div>
        </Section>

        <Section
          icon={<MapPin size={16} />}
          title="Contact details"
          delay="140ms"
        >
          <InfoItem label="Permanent address" value={address} isLong />
          <div className="pt-2.5 border-t border-slate-100">
            <InfoItem
              label="Emergency contact"
              value={emergencyPhone}
              color="text-rose-600"
            />
          </div>
        </Section>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row justify-between items-center gap-3">
        <div className="flex items-center gap-2 text-slate-500">
          <Calendar size={14} />
          <span className="text-xs font-medium">
            Registered {new Date(createdAt).toLocaleDateString()}
          </span>
        </div>
        <div className="flex items-center gap-2 text-slate-500">
          <Clock size={14} />
          <span className="text-xs font-medium">
            Last updated {new Date(updatedAt).toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
};

const Section = ({
  icon,
  title,
  delay,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  delay?: string;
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
    <div className="p-4 space-y-3">{children}</div>
  </section>
);

function InfoItem({
  label,
  value,
  isLong = false,
  color = "text-slate-800",
}: {
  label: string;
  value: any;
  isLong?: boolean;
  color?: string;
}) {
  return (
    <div
      className={`flex ${isLong ? "flex-col gap-1" : "justify-between items-center"} text-sm`}
    >
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <p className={`font-medium ${color} ${isLong ? "leading-relaxed" : ""}`}>
        {value || "—"}
      </p>
    </div>
  );
}

export default ShowUserById;
