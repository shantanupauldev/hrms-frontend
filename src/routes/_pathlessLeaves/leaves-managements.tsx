import { createFileRoute } from "@tanstack/react-router";
import Leaves from "@/components/LeavesComponents/Leaves";

export const Route = createFileRoute("/_pathlessLeaves/leaves-managements")({
  ssr: false,

  head: () => ({
    meta: [
      {
        title: "Leave Management | Hr Space",
      },
      {
        name: "description",
        content:
          "Manage employee leave requests, approvals, leave balances, and leave history in Hr Space.",
      },
      {
        name: "robots",
        content: "noindex, nofollow",
      },

      {
        property: "og:title",
        content: "Leave Management | Hr Space",
      },
      {
        property: "og:description",
        content: "Employee leave management dashboard in Hr Space.",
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
        content: "Leave Management | Hr Space",
      },
      {
        name: "twitter:description",
        content: "Employee leave management dashboard in Hr Space.",
      },
    ],

    links: [
      {
        rel: "canonical",
        href: "https://e2xhub.e2xinfotech.in/leaves-managements",
      },
    ],
  }),

  component: RouteComponent,
});

function RouteComponent() {
  return <Leaves />;
}
