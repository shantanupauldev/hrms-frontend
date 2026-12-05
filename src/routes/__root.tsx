import { lazy, Suspense, useEffect, useState } from "react";
import {
  HeadContent,
  Link,
  Scripts,
  createRootRoute,
  redirect,
  useRouterState,
} from "@tanstack/react-router";
import Cookies from "js-cookie";
import { useAuthStore } from "@/components/store/auth.store";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/react-query";
import { Toaster } from "react-hot-toast";
import appCss from "../styles.css?url";
import SideBar from "@/components/Constants/SideBar";
import Topbar from "@/components/Constants/Topbar";
import ChatWidget from "@/components/Chatbot/ChatWidget";

const TanStackRouterDevtoolsPanel = import.meta.env.PROD
  ? () => null
  : lazy(() =>
      import("@tanstack/react-router-devtools").then((m) => ({
        default: m.TanStackRouterDevtoolsPanel,
      }))
    );

const TanStackDevtools = import.meta.env.PROD
  ? () => null
  : lazy(() =>
      import("@tanstack/react-devtools").then((m) => ({
        default: m.TanStackDevtools,
      }))
    );

const OPEN_ROUTES = [
  "/auth",
  "/hr-space-by-e2x-infotech",
  "/privacy-policy",
  "/terms-and-conditions",
  "/data-deletion",
];

export const Route = createRootRoute({
  beforeLoad: ({ location }) => {
    // Server middleware handles the initial HTML request.
    // This guard covers client-side navigations and expired-token scenarios.
    if (typeof window === "undefined") return;
    if (OPEN_ROUTES.some((p) => location.pathname.startsWith(p))) return;

    const token = Cookies.get("auth_token");
    if (!token) {
      useAuthStore.getState().clearAuth();
      throw redirect({ to: "/auth/login" });
    }
  },

  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "HR Space : E2X Infotech",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/favicon.svg",
      },
      {
        rel: "icon",
        type: "image/x-icon",
        href: "/favicon.ico",
      },
      {
        rel: "apple-touch-icon",
        href: "/favicon.svg",
      },
      {
        rel: "manifest",
        href: "/manifest.json",
      },
    ],
    scripts: [
      {
        type: "text/javascript",
        children: `
          (function(c,l,a,r,i,t,y){
              if (c[a]) return;
              c[a]=function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "uwk7mk138a");
        `,
      },
    ],
  }),

  shellComponent: RootDocument,
  notFoundComponent: () => (
    <div className="h-screen flex items-center justify-center text-gray-600">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <Link to="/">Home</Link>
    </div>
  ),
});

function RootDocument({ children }: { children: React.ReactNode }) {
  const { location } = useRouterState();
  const isAuthRoute = OPEN_ROUTES.some((p) =>
    location.pathname.startsWith(p),
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const openDatePicker = (e: MouseEvent) => {
      const el = e.target;
      if (!(el instanceof HTMLInputElement) || el.type !== "date") return;
      if (el.readOnly || el.disabled) return;
      try {
        el.showPicker();
      } catch {
        // unsupported browser — native icon still works
      }
    };
    document.addEventListener("click", openDatePicker);
    return () => document.removeEventListener("click", openDatePicker);
  }, []);

  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <QueryClientProvider client={queryClient}>
          <Toaster position="top-right" />
          {isAuthRoute ? (
            <div>{children}</div>
          ) : (
            <div className="h-screen flex overflow-hidden">
              <SideBar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

              <div className="flex-1 min-w-0 flex flex-col">
                <Topbar onMenuClick={() => setMobileOpen(true)} />

                <main className="flex-1 overflow-y-auto overflow-x-hidden bg-slate-50 p-4 md:p-6">
                  {children}
                </main>
              </div>

              <ChatWidget />
            </div>
          )}
          <Suspense fallback={null}>
            <TanStackDevtools
              config={{
                position: "bottom-right",
              }}
              plugins={[
                {
                  name: "Tanstack Router",
                  render: (
                    <Suspense fallback={null}>
                      <TanStackRouterDevtoolsPanel />
                    </Suspense>
                  ),
                },
              ]}
            />
          </Suspense>
          <Scripts />
        </QueryClientProvider>
      </body>
    </html>
  );
}
