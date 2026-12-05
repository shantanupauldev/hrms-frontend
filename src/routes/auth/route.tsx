import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";
import Cookies from "js-cookie";

export const Route = createFileRoute("/auth")({
  beforeLoad: () => {
    if (typeof window === "undefined") return;
    if (Cookies.get("auth_token")) {
      throw redirect({ to: "/" });
    }
  },
  component: AuthLayout,
});

function AuthLayout() {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-50">
      <Outlet />
    </div>
  );
}
