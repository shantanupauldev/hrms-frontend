import Payroll from "@/components/PayrollComponenets/Payroll";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/payroll-managements")({
  ssr: false,

  head: () => ({
    meta: [
      {
        title: "Payroll Management | Hr Space",
      },
      {
        name: "description",
        content:
          "Manage employee payroll, salary processing, deductions, bonuses, and payroll reports in Hr Space.",
      },
      {
        name: "robots",
        content: "noindex, nofollow",
      },

      {
        property: "og:title",
        content: "Payroll Management | Hr Space",
      },
      {
        property: "og:description",
        content:
          "Employee payroll and salary management dashboard in Hr Space.",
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
        content: "Payroll Management | Hr Space",
      },
      {
        name: "twitter:description",
        content:
          "Employee payroll and salary management dashboard in Hr Space.",
      },
    ],

    links: [
      {
        rel: "canonical",
        href: "https://e2xhub.e2xinfotech.in/payroll-managements",
      },
    ],
  }),

  component: RouteComponent,
});

function RouteComponent() {
  return <Payroll />;
}
