import { createFileRoute } from "@tanstack/react-router";
import CarryForwardHistory from "@/components/LeavesComponents/CarryForwardHistory";

export const Route = createFileRoute(
  "/_pathlessLeaves/carry-forward-history/$empId",
)({
  ssr: false,

  loader: ({ params }) => params.empId,

  head: ({ params }) => ({
    meta: [
      {
        title: `Carry Forward History | Hr Space`,
      },
      {
        name: "description",
        content:
          "View when leave carry forward started and its full monthly history for an employee in Hr Space.",
      },
      {
        name: "robots",
        content: "noindex, nofollow",
      },

      {
        property: "og:title",
        content: `Carry Forward History | Hr Space`,
      },
      {
        property: "og:description",
        content: "Employee leave carry forward history in Hr Space.",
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
        content: `Carry Forward History | Hr Space`,
      },
      {
        name: "twitter:description",
        content: "Employee leave carry forward history in Hr Space.",
      },
    ],

    links: [
      {
        rel: "canonical",
        href: `https://e2xhub.e2xinfotech.in/carry-forward-history/${params.empId}`,
      },
    ],
  }),

  component: RouteComponent,
});

function RouteComponent() {
  return <CarryForwardHistory />;
}
