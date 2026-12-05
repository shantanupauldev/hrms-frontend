import { createFileRoute } from "@tanstack/react-router";
import Attendance from "@/components/AttendanceComponents/Attendance";

export const Route = createFileRoute("/_pathlessAttendance/attendance")({
  ssr: false,

  head: () => ({
    meta: [
      {
        title: "Attendance | Hr Space",
      },
      {
        name: "description",
        content:
          "Manage employee attendance, check-ins, work hours, and attendance reports in Hr Space.",
      },
      {
        name: "robots",
        content: "noindex, nofollow",
      },

      {
        property: "og:title",
        content: "Attendance | Hr Space",
      },
      {
        property: "og:description",
        content: "Employee attendance management dashboard in Hr Space.",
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
        content: "Attendance | Hr Space",
      },
      {
        name: "twitter:description",
        content: "Employee attendance management dashboard in Hr Space.",
      },
    ],

    links: [
      {
        rel: "canonical",
        href: "https://e2xhub.e2xinfotech.in/attendance",
      },
    ],
  }),

  component: RouteComponent,
});

function RouteComponent() {
  return <Attendance />;
}
