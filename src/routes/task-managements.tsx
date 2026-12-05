import { createFileRoute } from "@tanstack/react-router";
import Task from "@/components/TaskManagements/Task";

export const Route = createFileRoute("/task-managements")({
  ssr: false,

  head: () => ({
    meta: [
      {
        title: "Task Management | Hr Space",
      },
      {
        name: "description",
        content:
          "Manage employee tasks, assignments, deadlines, and task progress in Hr Space.",
      },
      {
        name: "robots",
        content: "noindex, nofollow",
      },

      {
        property: "og:title",
        content: "Task Management | Hr Space",
      },
      {
        property: "og:description",
        content: "Employee task and workflow management dashboard in Hr Space.",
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
        content: "Task Management | Hr Space",
      },
      {
        name: "twitter:description",
        content: "Employee task and workflow management dashboard in Hr Space.",
      },
    ],

    links: [
      {
        rel: "canonical",
        href: "https://e2xhub.e2xinfotech.in/task-managements",
      },
    ],
  }),

  component: RouteComponent,
});

function RouteComponent() {
  return <Task />;
}
