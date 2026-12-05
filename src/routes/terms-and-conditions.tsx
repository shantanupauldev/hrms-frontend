import { createFileRoute } from "@tanstack/react-router";
import TermsAndConditions from "@/components/Legal/TermsAndConditions";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions | HR Space" },
      {
        name: "description",
        content:
          "Terms and conditions governing use of HR Space by E2X Infotech, the internal HR platform for E2X Infotech employees.",
      },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Terms & Conditions | HR Space" },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: "https://e2xhub.e2xinfotech.in/terms-and-conditions" },
    ],
  }),
  component: TermsAndConditionsPage,
});

function TermsAndConditionsPage() {
  return <TermsAndConditions />;
}
