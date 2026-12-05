import { createMiddleware } from "@tanstack/react-start";

// Routes anyone can visit — no login needed
const PUBLIC_ROUTES = [
  "/hr-space-by-e2x-infotech",
  "/privacy-policy",
  "/terms-and-conditions",
  "/data-deletion",
];

// Routes that logged-in users should not visit
const AUTH_ROUTES = [
  "/auth/login",
  "/auth/reset-password",
  "/auth/forgot-password",
  "/auth/sso",
];

export const authMiddleware = createMiddleware().server(
  async ({ next, request }) => {
    const url = new URL(request.url);

    const accept = request.headers.get("accept") || "";
    const isHtmlRequest = accept.includes("text/html");

    const cookieHeader = request.headers.get("cookie") || "";
    const cookies = Object.fromEntries(
      cookieHeader.split(";").map((c) => {
        const eq = c.trim().indexOf("=");
        return [c.trim().slice(0, eq), c.trim().slice(eq + 1)];
      }),
    );

    const token = cookies["auth_token"];

    // Public pages — always open to everyone
    if (PUBLIC_ROUTES.some((p) => url.pathname.startsWith(p))) {
      return next();
    }

    // Auth pages — redirect logged-in users to dashboard
    if (AUTH_ROUTES.some((p) => url.pathname.startsWith(p))) {
      if (token && isHtmlRequest) {
        return Response.redirect(new URL("/", request.url), 302);
      }
      return next();
    }

    // Protected pages — redirect logged-out users to login
    if (!token) {
      if (isHtmlRequest) {
        return Response.redirect(new URL("/auth/login", request.url), 302);
      }
      return next();
    }

    return next({ context: { accessToken: token } });
  },
);
