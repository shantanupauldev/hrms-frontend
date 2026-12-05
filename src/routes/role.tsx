import { createFileRoute } from "@tanstack/react-router";
import Role from "@/components/RoleManagements/RoleManagements";

export const Route = createFileRoute("/role")({
  ssr: false,

  head: () => ({
    meta: [
      {
        title: "Role Management | Hr Space",
      },
      {
        name: "description",
        content:
          "Manage employee roles, permissions, access control, and organizational responsibilities in Hr Space.",
      },
      {
        name: "robots",
        content: "noindex, nofollow",
      },

      {
        property: "og:title",
        content: "Role Management | Hr Space",
      },
      {
        property: "og:description",
        content:
          "Employee role and permission management dashboard in Hr Space.",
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
        content: "Role Management | Hr Space",
      },
      {
        name: "twitter:description",
        content:
          "Employee role and permission management dashboard in Hr Space.",
      },
    ],

    links: [
      {
        rel: "canonical",
        href: "https://e2xhub.e2xinfotech.in/role",
      },
    ],
  }),

  component: RouteComponent,
});

function RouteComponent() {
  return <Role />;
}
