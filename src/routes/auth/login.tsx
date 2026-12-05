import { createFileRoute } from "@tanstack/react-router";
import Login from "@/components/Auth/Login";

export const Route = createFileRoute("/auth/login")({
  head: () => ({
    meta: [
      {
        title: "Login | Hr Space",
      },
      {
        name: "description",
        content:
          "Login to Hr Space to manage employees, payroll, attendance, and HR operations.",
      },
      {
        name: "robots",
        content: "noindex, nofollow",
      },

      {
        property: "og:title",
        content: "Login | Hr Space",
      },
      {
        property: "og:description",
        content:
          "Secure login portal for Hr Space HRMS platform.",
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
        content: "Login | Hr Space",
      },
      {
        name: "twitter:description",
        content:
          "Secure login portal for Hr Space HRMS platform.",
      },
    ],

    links: [
      {
        rel: "canonical",
        href: " https://e2xhub.e2xinfotech.in/auth/login",
      },
    ],
  }),

  component: LoginPage,
});

function LoginPage() {
  return <Login />;
}