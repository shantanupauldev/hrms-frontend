import { createFileRoute } from "@tanstack/react-router";
import MonthlySummaryPage from "@/components/MonthlyAttendanceSummary";

export const Route = createFileRoute("/monthly-summary")({
  ssr: false,

  head: () => ({
    meta: [
      { title: "Monthly Attendance Summary | HR Space" },
      {
        name: "description",
        content:
          "Configure and trigger monthly attendance summary emails for employees.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Monthly Attendance Summary | HR Space" },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: "https://e2xhub.e2xinfotech.in/monthly-summary" },
    ],
  }),

  component: RouteComponent,
});

function RouteComponent() {
  return <MonthlySummaryPage />;
}
