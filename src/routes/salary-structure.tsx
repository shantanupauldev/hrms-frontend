import { createFileRoute } from "@tanstack/react-router";
import EmpSelfSalaryStructure from "@/components/SalaryStructureEmp/EmpSelfSalaryStructure";

export const Route = createFileRoute("/salary-structure")({
  ssr: false,

  head: () => ({
    meta: [
      {
        title: "Salary Structure | Hr Space",
      },
      {
        name: "description",
        content:
          "View employee salary structure, earnings, deductions, and compensation details in Hr Space.",
      },
      {
        name: "robots",
        content: "noindex, nofollow",
      },
      {
        property: "og:title",
        content: "Salary Structure | Hr Space",
      },
      {
        property: "og:description",
        content:
          "Employee salary structure and compensation details in Hr Space.",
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
        content: "Salary Structure | Hr Space",
      },
      {
        name: "twitter:description",
        content:
          "Employee salary structure and compensation details in Hr Space.",
      },
    ],

    links: [
      {
        rel: "canonical",
        href: "https://e2xhub.e2xinfotech.in/salary-structure",
      },
    ],
  }),

  component: RouteComponent,
});

function RouteComponent() {
  return <EmpSelfSalaryStructure />;
}
