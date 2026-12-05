import { createFileRoute } from "@tanstack/react-router";
import Holiday from "@/components/HolidayComponents/Holiday";

export const Route = createFileRoute("/_pathlessHoliday/holiday-list")({
  ssr: false,

  head: () => ({
    meta: [
      {
        title: "Holiday List | Hr Space",
      },
      {
        name: "description",
        content:
          "Manage company holidays, holiday calendars, and employee holiday schedules in Hr Space.",
      },
      {
        name: "robots",
        content: "noindex, nofollow",
      },

      {
        property: "og:title",
        content: "Holiday List | Hr Space",
      },
      {
        property: "og:description",
        content: "Company holiday management dashboard in Hr Space.",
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
        content: "Holiday List | Hr Space",
      },
      {
        name: "twitter:description",
        content: "Company holiday management dashboard in Hr Space.",
      },
    ],

    links: [
      {
        rel: "canonical",
        href: "https://e2xhub.e2xinfotech.in/holiday-list",
      },
    ],
  }),

  component: RouteComponent,
});

function RouteComponent() {
  return <Holiday />;
}
