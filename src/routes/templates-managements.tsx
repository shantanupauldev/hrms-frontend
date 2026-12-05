import { createFileRoute } from "@tanstack/react-router";
import TemplatesEntry from "@/components/TemplatesManagements/TemplatesEntry";

export const Route = createFileRoute("/templates-managements")({
  ssr: false,

  head: () => ({
    meta: [
      {
        title: "Templates Management | Hr Space",
      },
      {
        name: "description",
        content:
          "Manage HR templates, employee document templates, payroll formats, and workflow templates in Hr Space.",
      },
      {
        name: "robots",
        content: "noindex, nofollow",
      },

      {
        property: "og:title",
        content: "Templates Management | Hr Space",
      },
      {
        property: "og:description",
        content: "HR templates and document management dashboard in Hr Space.",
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
        content: "Templates Management | Hr Space",
      },
      {
        name: "twitter:description",
        content: "HR templates and document management dashboard in Hr Space.",
      },
    ],

    links: [
      {
        rel: "canonical",
        href: "https://e2xhub.e2xinfotech.in/templates-managements",
      },
    ],
  }),

  component: RouteComponent,
});

function RouteComponent() {
  return <TemplatesEntry />;
}
