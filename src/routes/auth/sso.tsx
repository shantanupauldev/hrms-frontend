import { useEffect, useRef } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";
import { useLogin } from "@/hooks/useLogin";
import { ssoExchangeApi } from "@/services/authService";
import { getDeviceInfo, getOrCreateDeviceId } from "@/utils/device";

export const Route = createFileRoute("/auth/sso")({
  head: () => ({ meta: [{ title: "Signing in | Hr Space" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: SsoComplete,
});

// The backend sends the browser here after a successful SSO sign-in with a short-lived one-time code.
function SsoComplete() {
  const navigate = useNavigate();
  const exchange = useLogin(ssoExchangeApi);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const code = new URLSearchParams(window.location.search).get("code");
    // Drop the code from the address bar/history straight away.
    window.history.replaceState(null, "", "/auth/sso");
    if (!code) {
      navigate({ to: "/auth/login" });
      return;
    }
    exchange
      .mutateAsync({ code, deviceId: getOrCreateDeviceId(), ...getDeviceInfo() })
      .then((result) => {
        const roles = result.user.roles ?? [];
        navigate({ to: roles.includes("EMPLOYEE") ? "/attendance" : "/" });
      })
      .catch((error: any) => {
        toast.error(error?.response?.data?.message || "SSO sign-in failed");
        navigate({ to: "/auth/login" });
      });
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center gap-2 text-slate-600">
      <Loader2 className="animate-spin" size={18} /> Signing you in...
    </div>
  );
}
