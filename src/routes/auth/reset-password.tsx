import { createFileRoute } from "@tanstack/react-router";
import ResetPasswordForm from "@/components/Auth/ResetPasswordForm";

type ResetPasswordSearch = {
  okay?: string;
};

export const Route = createFileRoute("/auth/reset-password")({
  validateSearch: (search: Record<string, unknown>): ResetPasswordSearch => ({
    okay: typeof search.okay === "string" ? search.okay : "",
  }),

   head: () => ({
    meta: [
      {
        title: "Reset Password | Hr Space",
      },
      {
        name: "description",
        content:
          "Create a new password securely for your Hr Space account.",
      },
      {
        name: "robots",
        content: "noindex, nofollow",
      },
      {
        property: "og:title",
        content: "Reset Password | Hr Space",
      },
      {
        property: "og:description",
        content:
          "Secure password reset page for Hr Space users.",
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
        content: "Reset Password | Hr Space",
      },
      {
        name: "twitter:description",
        content:
          "Secure password reset page for Hr Space users.",
      },
    ],

    links: [
      {
        rel: "canonical",
        href: "https://e2xhub.e2xinfotech.in/auth/reset-password",
      },
    ],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  const { okay } = Route.useSearch();

  return (
    <>
      <ResetPasswordForm token={okay || ""} />
    </>
  );
}
