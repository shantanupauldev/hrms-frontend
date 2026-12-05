import { createFileRoute } from "@tanstack/react-router";
import LeaveHistory from "@/components/LeavesComponents/LeaveHistory";

export const Route = createFileRoute("/_pathlessLeaves/leave-history/$empId")({
  ssr: false,

  loader: ({ params }) => params.empId,

  head: ({ params }) => ({
    meta: [
      {
        title: `Leave History | Hr Space`,
      },
      {
        name: "description",
        content:
          "View employee leave history, approvals, leave balance, and leave records in Hr Space.",
      },
      {
        name: "robots",
        content: "noindex, nofollow",
      },

      {
        property: "og:title",
        content: `Leave History | Hr Space`,
      },
      {
        property: "og:description",
        content: "Employee leave history and records in Hr Space.",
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
        content: `Leave History | Hr Space`,
      },
      {
        name: "twitter:description",
        content: "Employee leave history and records in Hr Space.",
      },
    ],

    links: [
      {
        rel: "canonical",
        href: `https://e2xhub.e2xinfotech.in/leave-history/${params.empId}`,
      },
    ],
  }),

  component: RouteComponent,
});

function RouteComponent() {
  return <LeaveHistory />;
}
