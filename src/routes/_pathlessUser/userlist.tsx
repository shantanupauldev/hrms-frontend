import UserList from "@/components/UserComponents/UserList";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_pathlessUser/userlist")({
  ssr: false,

  head: () => ({
    meta: [
      {
        title: "User List | Hr Space",
      },
      {
        name: "description",
        content:
          "Manage employees, user accounts, staff records, and workforce details in Hr Space.",
      },
      {
        name: "robots",
        content: "noindex, nofollow",
      },

      {
        property: "og:title",
        content: "User List | Hr Space",
      },
      {
        property: "og:description",
        content: "Employee and user management dashboard in Hr Space.",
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
        content: "User List | Hr Space",
      },
      {
        name: "twitter:description",
        content: "Employee and user management dashboard in Hr Space.",
      },
    ],

    links: [
      {
        rel: "canonical",
        href: "https://e2xhub.e2xinfotech.in/userlist",
      },
    ],
  }),

  component: RouteComponent,
});

function RouteComponent() {
  return <UserList />;
}
