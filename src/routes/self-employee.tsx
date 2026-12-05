import { createFileRoute } from "@tanstack/react-router";
import SelfEmpOnlyUser from "@/components/UserComponents/SelfEmpOnlyUser";

export const Route = createFileRoute("/self-employee")({
  ssr: false,

  head: () => ({
    meta: [
      {
        title: "My Employee Profile | Hr Space",
      },
      {
        name: "description",
        content:
          "View and manage your employee profile, personal details, and account information in Hr Space.",
      },
      {
        name: "robots",
        content: "noindex, nofollow",
      },

      {
        property: "og:title",
        content: "My Employee Profile | Hr Space",
      },
      {
        property: "og:description",
        content: "Employee self-service profile dashboard in Hr Space.",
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
        content: "My Employee Profile | Hr Space",
      },
      {
        name: "twitter:description",
        content: "Employee self-service profile dashboard in Hr Space.",
      },
    ],

    links: [
      {
        rel: "canonical",
        href: "https://e2xhub.e2xinfotech.in/self-employee",
      },
    ],
  }),

  component: RouteComponent,
});

function RouteComponent() {
  return <SelfEmpOnlyUser />;
}
