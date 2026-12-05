import { createFileRoute } from "@tanstack/react-router";
import DocumentPage from "@/components/Documents/DocumentPage";

export const Route = createFileRoute("/documents")({
  ssr: false,

  head: () => ({
    meta: [
      {
        title: "Documents | Hr Space",
      },
      {
        name: "description",
        content:
          "Access and manage employee documents, company files, and HR records securely in Hr Space.",
      },
      {
        name: "robots",
        content: "noindex, nofollow",
      },

      {
        property: "og:title",
        content: "Documents | Hr Space",
      },
      {
        property: "og:description",
        content: "Secure employee document management system in Hr Space.",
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
        content: "Documents | Hr Space",
      },
      {
        name: "twitter:description",
        content: "Secure employee document management system in Hr Space.",
      },
    ],

    links: [
      {
        rel: "canonical",
        href: "https://e2xhub.e2xinfotech.in/documents",
      },
    ],
  }),

  component: RouteComponent,
});

function RouteComponent() {
  return <DocumentPage />;
}
