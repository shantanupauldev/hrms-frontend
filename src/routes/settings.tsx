import { createFileRoute } from "@tanstack/react-router";
import {
  Settings as SettingsIcon,
  UserCog,
  BellRing,
  ShieldCheck,
  Palette,
  Monitor,
  ChevronRight,
  Globe,
} from "lucide-react";

export const Route = createFileRoute("/settings")({
  ssr: false,

  head: () => ({
    meta: [
      {
        title: "Settings | HR Space",
      },
      {
        name: "description",
        content:
          "Manage account preferences, notifications, security, appearance, and regional settings in HR Space.",
      },
      {
        name: "robots",
        content: "noindex, nofollow",
      },

      {
        property: "og:title",
        content: "Settings | HR Space",
      },
      {
        property: "og:description",
        content:
          "Configure your HR Space workspace, privacy, and account settings.",
      },
      {
        property: "og:type",
        content: "website",
      },

      {
        name: "twitter:card",
        content: "summary",
      },
      {
        name: "twitter:title",
        content: "Settings | HR Space",
      },
      {
        name: "twitter:description",
        content:
          "Configure your HR Space workspace, privacy, and account settings.",
      },
    ],

    links: [
      {
        rel: "canonical",
        href: "https://e2xhub.e2xinfotech.in/settings",
      },
    ],
  }),

  component: SettingsComponent,
});

function SettingsComponent() {
  return (
    <div className="max-w-3xl space-y-4">
      <div className="flex items-center gap-2.5">
        <div className="h-10 w-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
          <SettingsIcon size={20} />
        </div>
        <div>
          <h1 className="text-lg font-bold text-slate-900">
            System Settings
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Configure your personal workspace and preferences
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 animate-in fade-in slide-in-from-bottom-2 duration-500">
        <SettingsCard
          icon={<UserCog size={18} />}
          tint="blue"
          title="Account preferences"
          description="Manage your profile visibility, language, and regional formats."
        />

        <SettingsCard
          icon={<BellRing size={18} />}
          tint="amber"
          title="Notification center"
          description="Control how you receive alerts for leave approvals and payroll updates."
        />

        <SettingsCard
          icon={<ShieldCheck size={18} />}
          tint="emerald"
          title="Privacy & security"
          description="Update your password, manage active sessions, and multi-factor authentication."
        />

        <SettingsCard
          icon={<Palette size={18} />}
          tint="indigo"
          title="Appearance"
          description="Toggle between light and high-contrast modes for better readability."
        />

        <SettingsCard
          icon={<Globe size={18} />}
          tint="sky"
          title="Regional & time"
          description="Set your local timezone and date/time display formats."
        />
      </div>

      <div className="pt-4 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-3">
        <div className="flex items-center gap-2 text-slate-400">
          <Monitor size={14} />
          <span className="text-xs font-medium">
            Environment: Production
          </span>
        </div>
        <div className="text-xs text-slate-400">HR Space v2.4.0</div>
      </div>
    </div>
  );
}

const TINTS: Record<string, string> = {
  blue: "bg-blue-50 text-blue-600",
  amber: "bg-amber-50 text-amber-600",
  emerald: "bg-emerald-50 text-emerald-600",
  indigo: "bg-indigo-50 text-indigo-600",
  sky: "bg-sky-50 text-sky-600",
};

function SettingsCard({
  icon,
  tint,
  title,
  description,
}: {
  icon: React.ReactNode;
  tint: string;
  title: string;
  description: string;
}) {
  return (
    <button
      type="button"
      className="group flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:border-blue-200 transition-colors cursor-pointer text-left"
    >
      <div className="flex items-center gap-4">
        <div
          className={`h-11 w-11 rounded-lg flex items-center justify-center shrink-0 ${TINTS[tint]}`}
        >
          {icon}
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
          <p className="text-xs text-slate-500 mt-0.5">{description}</p>
        </div>
      </div>

      <ChevronRight
        size={18}
        className="text-slate-300 group-hover:text-blue-600 transition-transform group-hover:translate-x-0.5 shrink-0"
      />
    </button>
  );
}