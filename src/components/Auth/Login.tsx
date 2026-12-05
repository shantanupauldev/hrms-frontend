import { useEffect, useRef, useState } from "react";
import { Eye, EyeOff, Loader2, ArrowRight, Mail, Lock, Fingerprint } from "lucide-react";

import { useForm } from "@tanstack/react-form";
import { useLogin } from "@/hooks/useLogin";
import { notify } from "@/lib/notify.tsx";
import toast from "react-hot-toast";
import { Link, useNavigate } from "@tanstack/react-router";

import { getDeviceInfo, getOrCreateDeviceId } from "@/utils/device";
import AuthShell from "./AuthShell";
import { getSsoConfig, googleLoginApi, ssoLoginUrl, type SsoConfig } from "@/services/authService";

const SSO_ERRORS: Record<string, string> = {
  no_account: "No HR Space account exists for that email. Ask HR to add you.",
  denied: "SSO sign-in was not accepted. Please try again.",
  unavailable: "SSO is temporarily unavailable.",
};

declare global {
  interface Window {
    google?: any;
  }
}

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const loginMutation = useLogin();
  const googleMutation = useLogin(googleLoginApi);
  const [sso, setSso] = useState<SsoConfig | null>(null);
  const [googleReady, setGoogleReady] = useState(false);
  const googleBtnRef = useRef<HTMLDivElement>(null);

  const afterLogin = async (result: { user: { roles?: string[] } }) => {
    toast.dismiss();
    notify.success("Welcome back to HR Space!");
    await navigate({ to: (result.user.roles ?? []).includes("EMPLOYEE") ? "/attendance" : "/" });
  };

  useEffect(() => {
    const err = new URLSearchParams(window.location.search).get("sso_error");
    if (err) {
      notify.error(SSO_ERRORS[err] ?? SSO_ERRORS.denied);
      window.history.replaceState(null, "", "/auth/login");
    }
    getSsoConfig().then(setSso).catch(() => setSso(null));
  }, []);

  useEffect(() => {
    const clientId = sso?.googleClientId;
    if (!clientId) return;
    const init = () => {
      if (!window.google) return;
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: async (resp: { credential: string }) => {
          try {
            notify.loading("Authenticating...");
            await afterLogin(
              await googleMutation.mutateAsync({
                credential: resp.credential,
                deviceId: getOrCreateDeviceId(),
                ...getDeviceInfo(),
              })
            );
          } catch (error: any) {
            toast.dismiss();
            notify.error(error?.response?.data?.message || "Google sign-in failed");
          }
        },
      });
      if (googleBtnRef.current) {
        window.google.accounts.id.renderButton(googleBtnRef.current, {
          type: "standard",
          size: "large",
          theme: "outline",
        });
      }
      setGoogleReady(true);
    };
    if (window.google) { init(); return; }
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.onload = init;
    document.head.appendChild(script);
  }, [sso?.googleClientId]);

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
      deviceId: "",
    },

    onSubmit: async ({ value }) => {
      try {
        notify.loading("Authenticating...");

        const deviceId = getOrCreateDeviceId();

        const result = await loginMutation.mutateAsync({
          ...value,
          deviceId,
          ...getDeviceInfo(),
        });

        toast.dismiss();

        notify.success("Welcome back to HR Space!");

        form.reset();

        const roles = result.user.roles ?? [];

        if (roles.includes("EMPLOYEE")) {
          await navigate({ to: "/attendance" });
        } else {
          await navigate({ to: "/" });
        }
      } catch (error: any) {
        toast.dismiss();

        notify.error(error?.response?.data?.message || "Authentication failed");

        form.setFieldValue("password", "");
      }
    },
  });

  const isLoading = form.state.isSubmitting;

  return (
    <AuthShell
      badge="HR Space Secure Workspace"
      title="Welcome back to HR Space"
      subtitle="Access your HR portal — payroll, attendance & leave."
    >
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
      >
        <form.Field name="email">
          {(field) => (
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Work Email Address <span className="text-rose-500">*</span>
              </label>

              <div className="relative">
                <Mail
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
                <input
                  type="email"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  placeholder="name@company.com"
                  autoComplete="email"
                  className="w-full h-11 bg-white border border-slate-300 rounded-lg pl-9 pr-3 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
                />
              </div>
            </div>
          )}
        </form.Field>

        <form.Field name="password">
          {(field) => (
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-600">
                  Password <span className="text-rose-500">*</span>
                </label>

                <Link
                  to="/auth/forgot-password"
                  className="text-xs font-medium text-blue-600 hover:text-blue-700 transition-colors"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative">
                <Lock
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  placeholder="••••••••••••"
                  autoComplete="current-password"
                  className="w-full h-11 bg-white border border-slate-300 rounded-lg pl-9 pr-11 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>
          )}
        </form.Field>

        {/* REMEMBER + device note */}
        <div className="flex items-center justify-between pt-1">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 rounded border-slate-300 accent-blue-600"
            />
            <span className="text-xs text-slate-600">
              Remember this device for 30 days
            </span>
          </label>

          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
            <Fingerprint size={11} />
            Device-limited
          </span>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full h-11 flex items-center justify-center gap-2 bg-blue-600 text-white rounded-lg text-sm font-semibold shadow-sm hover:bg-blue-700 transition active:scale-[0.99] disabled:opacity-50 cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="animate-spin" size={17} />
              Signing in...
            </>
          ) : (
            <>
              Sign in to HR Space
              <ArrowRight size={17} />
            </>
          )}
        </button>
      </form>

      {(sso?.sso || sso?.googleClientId) && (
        <div className="mt-5 space-y-3">
          <div className="flex items-center gap-3 text-[11px] text-slate-400">
            <div className="h-px flex-1 bg-slate-200" />
            or
            <div className="h-px flex-1 bg-slate-200" />
          </div>
          {sso?.googleClientId && (
            <>
              {/* Hidden GIS-rendered button — provides a reliable popup trigger */}
              <div ref={googleBtnRef} className="hidden" aria-hidden="true" />
            <button
              type="button"
              disabled={!googleReady}
              onClick={() => googleBtnRef.current?.querySelector<HTMLElement>("div[role='button']")?.click()}
              className="w-full h-11 flex items-center justify-center gap-3 bg-white border border-slate-300 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 transition active:scale-[0.99] disabled:opacity-50 cursor-pointer"
            >
              <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                <path fill="none" d="M0 0h48v48H0z"/>
              </svg>
              Sign in with Google
            </button>
            </>
          )}
          {sso?.sso && (
            <a
              href={ssoLoginUrl}
              className="w-full h-11 flex items-center justify-center gap-2 border border-slate-300 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
            >
              Sign in with SSO
            </a>
          )}
        </div>
      )}
    </AuthShell>
  );
}
