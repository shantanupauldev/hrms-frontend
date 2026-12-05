import { createFileRoute } from "@tanstack/react-router";
import Dashboard from "@/components/Dashboard/Dashboard";

export const Route = createFileRoute("/")({
  ssr: false,

  head: () => ({
    meta: [
      {
        title: "Dashboard | Hr Space",
      },
      {
        name: "robots",
        content: "noindex, nofollow",
      },
      {
        name: "description",
        content:
          "HR Space employee dashboard for attendance, payroll, leave, and employee management.",
      },
    ],
  }),

  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <Dashboard />
    </>
  );
}