import { createFileRoute } from "@tanstack/react-router";
import DataDeletion from "@/components/Legal/DataDeletion";

export const Route = createFileRoute("/data-deletion")({
  head: () => ({
    meta: [
      { title: "Account & Data Deletion | HR Space" },
      {
        name: "description",
        content:
          "How to request deletion of your HR Space account and personal data, and what is retained for legal compliance.",
      },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Account & Data Deletion | HR Space" },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: "https://e2xhub.e2xinfotech.in/data-deletion" },
    ],
  }),
  component: DataDeletionPage,
});

function DataDeletionPage() {
  return <DataDeletion />;
}
