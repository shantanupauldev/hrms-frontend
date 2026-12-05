import type { ReactNode } from "react";
import {
  Lock,
  ShieldCheck,
  Fingerprint,
  Users,
  Wallet,
  FileCheck2,
} from "lucide-react";

const SUPPORT_EMAIL = "e2xinfotech@gmail.com";

type AuthShellProps = {
  badge: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  /** Override the default SSL + IT-support footer. */
  footer?: ReactNode;
};

export default function AuthShell({
  badge,
  title,
  subtitle,
  children,
  footer,
}: AuthShellProps) {
  return (
    <div className="h-screen w-full bg-slate-100 flex items-center justify-center p-4 sm:p-6 lg:p-10 overflow-hidden">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden max-h-full">
        <div className="relative hidden lg:flex flex-col justify-between bg-slate-50 border-r border-slate-200 p-10 xl:p-12">
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(#0f172a 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />

          <div className="relative z-10 space-y-8">
            <div className="flex flex-wrap gap-2">
              {[
                { icon: ShieldCheck, label: "Role-based access" },
                { icon: Fingerprint, label: "Device-limited login" },
                { icon: Lock, label: "Encrypted transport" },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-slate-200 rounded-full text-[11px] font-medium text-slate-600"
                >
                  <Icon size={12} className="text-slate-400" />
                  {label}
                </span>
              ))}
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl xl:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
                All-in-one Human Capital Management
              </h1>

              <p className="text-sm text-slate-500 leading-relaxed max-w-md">
                Payroll, IST-based biometric attendance, leave workflows, task
                tracking and HR letters — for E2X Infotech, in one place.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 max-w-md">
              <div className="bg-white border border-slate-200 rounded-lg p-4">
                <div className="flex items-center gap-2 text-slate-400">
                  <Users size={13} />
                  <span className="text-[10px] font-semibold uppercase tracking-wider">
                    Attendance
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-slate-800">
                  Shift-aware
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Geofenced, IST timezone
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-4">
                <div className="flex items-center gap-2 text-slate-400">
                  <Wallet size={13} />
                  <span className="text-[10px] font-semibold uppercase tracking-wider">
                    Payroll
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-slate-800">
                  Structured
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Salary structures &amp; slips
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-4 py-3 max-w-md">
              <FileCheck2 size={14} className="text-slate-400 shrink-0" />
              <span className="text-[11px] text-slate-500">
                Every action is written to the audit &amp; error log.
              </span>
            </div>
          </div>

          <p className="relative z-10 text-[11px] text-slate-400 pt-8">
            Access is restricted to authorized E2X Infotech personnel.
          </p>
        </div>

        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-12 overflow-y-auto">
          <div className="w-full max-w-sm space-y-7">
            <img src="/logo.svg" alt="HR Space" className="h-7 w-auto" />

            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-full text-[11px] font-medium text-slate-500">
                <Lock size={11} />
                {badge}
              </span>

              <h2 className="text-2xl font-bold text-slate-900">{title}</h2>

              <p className="text-sm text-slate-500">{subtitle}</p>
            </div>

            {children}

            <div className="pt-5 border-t border-slate-100 space-y-2 text-center">
              {footer ?? (
                <>
                  <div className="flex items-center justify-center gap-1.5 text-slate-400">
                    <Lock size={11} />
                    <span className="text-[11px] font-medium">
                      Protected with 256-bit SSL encryption
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-400">
                    Need help signing in? Contact{" "}
                    <a
                      href={`mailto:${SUPPORT_EMAIL}`}
                      className="text-blue-600 font-medium hover:text-blue-700 break-all"
                    >
                      IT support
                    </a>
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
