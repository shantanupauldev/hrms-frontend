import { useEffect, useState } from "react";
import { useSelfProfile } from "@/hooks/useEmployees";
import Spinner from "../ui/Spinner";
import EditProfileModal from "./EditProfileModal";
import ChangePasswordModal from "./ChangePasswordModal";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiAlertCircle,
  FiMapPin,
  FiClock,
  FiEdit3,
  FiLock,
  FiPlus,
  FiCopy,
  FiX,
} from "react-icons/fi";
import ProfileImage from "../Constants/ProfileImage";
import { notify } from "@/lib/notify";

const ProfileCard = () => {
  const { data, isLoading, isError } = useSelfProfile();
  const [editOpen, setEditOpen] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);

  if (isLoading)
    return (
      <div className="max-w-5xl space-y-4 animate-pulse">
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="h-20 bg-slate-100" />
          <div className="px-4 pb-5 -mt-10 flex items-end gap-4">
            <div className="h-24 w-24 rounded-full bg-slate-200 ring-4 ring-white" />
            <div className="pb-2 space-y-2">
              <div className="h-5 w-40 bg-slate-200 rounded" />
              <div className="h-3 w-24 bg-slate-100 rounded" />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center h-40">
          <Spinner />
        </div>
      </div>
    );
  if (isError || !data)
    return (
      <div className="max-w-lg mx-auto mt-10 p-8 border border-rose-100 bg-rose-50 rounded-xl text-center">
        <FiAlertCircle className="mx-auto text-rose-500 mb-2" size={28} />
        <p className="text-rose-600 font-semibold text-sm">
          We couldn't load your profile
        </p>
        <p className="text-rose-400 text-xs mt-1">
          Please refresh the page or try again in a moment.
        </p>
      </div>
    );

  const {
    id,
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

  const completionFields = [phone, address, fatherName, motherName, bloodGroup, emergencyPhone];
  const filledCount = completionFields.filter(Boolean).length;
  const completionPct = Math.round((filledCount / completionFields.length) * 100);

  const copyToClipboard = (value: string, label: string) => {
    navigator.clipboard.writeText(value);
    notify.success(`${label} copied`);
  };

  return (
    <>
      <div className="max-w-5xl space-y-4">
        <div className="relative bg-white border border-slate-200 rounded-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-500">
          <div className="h-20 bg-gradient-to-r from-blue-600 to-indigo-600" />
          <div className="px-4 pb-5 -mt-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 text-center sm:text-left">
              <ProfileImage variant="circle" editable />
              <div className="pb-1">
                <div className="flex items-center gap-2 justify-center sm:justify-start">
                  <h2 className="text-xl font-bold text-slate-900">
                    {fullName}
                  </h2>
                  <span className="px-2 py-0.5 bg-blue-50 text-blue-600 border border-blue-100 text-[10px] font-bold uppercase rounded-full">
                    ID {id}
                  </span>
                </div>
                <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 mt-2">
                  {roles.map((role: string) => (
                    <span
                      key={role}
                      className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide border border-slate-200 px-2 py-0.5 rounded-full bg-slate-50"
                    >
                      {role.replace("_", " ")}
                    </span>
                  ))}
                </div>
                {completionPct < 100 && (
                  <button
                    onClick={() => setEditOpen(true)}
                    className="flex items-center gap-2 mt-3 group cursor-pointer"
                    title="Complete your profile"
                  >
                    <AnimatedProgressBar percent={completionPct} />
                    <span className="text-[11px] font-semibold text-slate-400 group-hover:text-blue-600 transition-colors">
                      Profile {completionPct}% complete
                    </span>
                  </button>
                )}
              </div>
            </div>

            <div className="flex gap-3 w-full md:w-auto pb-1">
              <button
                onClick={() => setEditOpen(true)}
                className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 h-10 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
              >
                <FiEdit3 /> Edit Profile
              </button>
              <button
                onClick={() => setPasswordOpen(true)}
                className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 h-10 border border-slate-200 text-slate-600 text-sm font-medium rounded-lg hover:bg-rose-50 hover:text-rose-600 hover:border-rose-100 transition-colors cursor-pointer"
              >
                <FiLock /> Change Password
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-4">
            <section
              className="bg-white border border-slate-200 rounded-xl overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-500 hover:border-slate-300 transition-colors"
              style={{ animationDelay: "80ms" }}
            >
              <SectionHeader icon={<FiMail />} tint="blue" title="Contact Information" />
              <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <InfoBlock
                  label="Email Address"
                  value={email}
                  icon={<FiMail />}
                  onCopy={() => copyToClipboard(email, "Email")}
                />
                <InfoBlock
                  label="Primary Phone"
                  value={phone}
                  icon={<FiPhone />}
                  onCopy={phone ? () => copyToClipboard(phone, "Phone number") : undefined}
                  onAdd={() => setEditOpen(true)}
                />
                <div className="md:col-span-2">
                  <InfoBlock
                    label="Residential Address"
                    value={address}
                    icon={<FiMapPin />}
                    onAdd={() => setEditOpen(true)}
                  />
                </div>
              </div>
            </section>

            <section
              className="bg-white border border-slate-200 rounded-xl overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-500 hover:border-slate-300 transition-colors"
              style={{ animationDelay: "140ms" }}
            >
              <SectionHeader icon={<FiUser />} tint="blue" title="Family & Personal" />
              <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <InfoBlock label="Father's Name" value={fatherName} onAdd={() => setEditOpen(true)} />
                <InfoBlock label="Mother's Name" value={motherName} onAdd={() => setEditOpen(true)} />
              </div>
            </section>
          </div>

          <div className="space-y-4">
            <section
              className="bg-white border border-slate-200 rounded-xl overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-500 hover:border-slate-300 transition-colors"
              style={{ animationDelay: "80ms" }}
            >
              <SectionHeader icon={<FiAlertCircle />} tint="rose" title="Emergency & Health" />
              <div className="p-4 space-y-4">
                {bloodGroup ? (
                  <div className="flex items-center justify-between p-4 bg-rose-50 border border-rose-100 rounded-xl">
                    <p className="text-xs font-medium text-rose-500 uppercase tracking-wide">
                      Blood Group
                    </p>
                    <p className="text-xl font-bold text-rose-700">
                      {bloodGroup}
                    </p>
                  </div>
                ) : (
                  <button
                    onClick={() => setEditOpen(true)}
                    className="w-full flex items-center justify-between p-4 bg-rose-50/50 border border-dashed border-rose-200 rounded-xl hover:bg-rose-50 transition-colors cursor-pointer"
                  >
                    <p className="text-xs font-medium text-rose-500 uppercase tracking-wide">
                      Blood Group
                    </p>
                    <span className="text-xs font-semibold text-rose-500 flex items-center gap-1">
                      <FiPlus size={12} /> Add
                    </span>
                  </button>
                )}
                <InfoBlock
                  label="Emergency Contact"
                  value={emergencyPhone}
                  icon={<FiPhone />}
                  onAdd={() => setEditOpen(true)}
                />
              </div>
            </section>

            <section
              className="bg-white border border-slate-200 rounded-xl p-5 animate-in fade-in slide-in-from-bottom-2 duration-500 hover:border-slate-300 transition-colors"
              style={{ animationDelay: "140ms" }}
            >
              <div className="flex items-center gap-2 text-slate-400 mb-4 pb-3 border-b border-slate-100">
                <FiClock size={14} />
                <h3 className="text-xs font-semibold uppercase tracking-wide">
                  Account History
                </h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-medium text-slate-400">
                    Joined On
                  </span>
                  <span className="text-xs font-semibold text-slate-700">
                    {new Date(createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-medium text-slate-400">
                    Last Updated
                  </span>
                  <span className="text-xs font-semibold text-slate-700">
                    {new Date(updatedAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      {editOpen && (
        <Drawer
          title="Edit Profile"
          subtitle="Update your personal details"
          onClose={() => setEditOpen(false)}
        >
          <EditProfileModal data={data} onClose={() => setEditOpen(false)} />
        </Drawer>
      )}

      {passwordOpen && (
        <Drawer
          title="Change Password"
          subtitle="Keep your account secure"
          onClose={() => setPasswordOpen(false)}
        >
          <ChangePasswordModal onClose={() => setPasswordOpen(false)} />
        </Drawer>
      )}
    </>
  );
};

function Drawer({
  title,
  subtitle,
  onClose,
  children,
}: {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onClose}
      />
      <div className="absolute right-0 top-0 h-full w-full max-w-lg bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 shrink-0">
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-slate-900 truncate">
              {title}
            </h3>
            {subtitle && (
              <p className="text-xs text-slate-500 mt-0.5 truncate">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition cursor-pointer shrink-0"
          >
            <FiX size={18} />
          </button>
        </div>
        <div className="flex-1 min-h-0">{children}</div>
      </div>
    </div>
  );
}

const AnimatedProgressBar = ({ percent }: { percent: number }) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setWidth(percent));
    return () => cancelAnimationFrame(frame);
  }, [percent]);

  return (
    <div className="w-28 h-1.5 rounded-full bg-slate-100 overflow-hidden">
      <div
        className="h-full bg-blue-500 rounded-full transition-all duration-700 ease-out"
        style={{ width: `${width}%` }}
      />
    </div>
  );
};

const tintClasses: Record<string, string> = {
  blue: "bg-blue-50 text-blue-600",
  rose: "bg-rose-50 text-rose-600",
};

const SectionHeader = ({
  icon,
  title,
  tint = "blue",
}: {
  icon: React.ReactNode;
  title: string;
  tint?: "blue" | "rose";
}) => (
  <div className="p-4 border-b border-slate-100 flex items-center gap-2.5">
    <span
      className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 ${tintClasses[tint]}`}
    >
      {icon}
    </span>
    <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
  </div>
);

const InfoBlock = ({
  label,
  value,
  icon,
  onAdd,
  onCopy,
}: {
  label: string;
  value: any;
  icon?: React.ReactNode;
  onAdd?: () => void;
  onCopy?: () => void;
}) => {
  if (!value && onAdd) {
    return (
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-slate-400">{label}</label>
        <button
          onClick={onAdd}
          className="flex items-center gap-1.5 text-sm font-semibold text-blue-500 hover:text-blue-600 transition-colors cursor-pointer w-fit"
        >
          <FiPlus size={13} /> Add {label.toLowerCase()}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1 group">
      <label className="text-xs font-medium text-slate-400">{label}</label>
      <div className="flex items-center gap-2">
        {icon && <span className="text-slate-300">{icon}</span>}
        <p className="text-sm font-semibold text-slate-700">
          {value || "Not Provided"}
        </p>
        {value && onCopy && (
          <button
            onClick={onCopy}
            title={`Copy ${label.toLowerCase()}`}
            className="text-slate-300 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
          >
            <FiCopy size={13} />
          </button>
        )}
      </div>
    </div>
  );
};

export default ProfileCard;
