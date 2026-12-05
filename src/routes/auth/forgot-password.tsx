import { createFileRoute } from "@tanstack/react-router";
import ForgotPasswordForm from "@/components/Auth/ForgotPasswordForm";

export const Route = createFileRoute("/auth/forgot-password")({
  head: () => ({
    meta: [
      {
        title: "Forgot Password | Hr Space",
      },
      {
        name: "description",
        content:
          "Reset your Hr Space account password securely.",
      },
      {
        name: "robots",
        content: "noindex, nofollow",
      },
      {
        property: "og:title",
        content: "Forgot Password | Hr Space",
      },
      {
        property: "og:description",
        content:
          "Secure password recovery for your Hr Space account.",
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
        content: "Forgot Password | Hr Space",
      },
      {
        name: "twitter:description",
        content:
          "Secure password recovery for your Hr Space account.",
      },
    ],

    links: [
      {
        rel: "canonical",
        href: "https://e2xhub.e2xinfotech.in/auth/forgot-password",
      },
    ],
  }),

  component: RouteComponent,
});

function RouteComponent() {
  return <ForgotPasswordForm />;
}