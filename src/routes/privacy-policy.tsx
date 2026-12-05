import { createFileRoute } from "@tanstack/react-router";
import PrivacyPolicy from "@/components/Legal/PrivacyPolicy";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | HR Space" },
      {
        name: "description",
        content:
          "How HR Space by E2X Infotech collects, uses, and protects employee data across the web and mobile app.",
      },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Privacy Policy | HR Space" },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: "https://e2xhub.e2xinfotech.in/privacy-policy" },
    ],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return <PrivacyPolicy />;
}
