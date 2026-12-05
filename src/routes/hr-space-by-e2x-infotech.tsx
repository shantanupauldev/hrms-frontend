import { createFileRoute } from "@tanstack/react-router";
import LandingPage from "@/components/Landing/LandingPage";

export const Route = createFileRoute("/hr-space-by-e2x-infotech")({
  head: () => ({
    meta: [
      { title: "HR Space — Smart HR Management for E2X Infotech" },
      {
        name: "description",
        content:
          "HR Space handles attendance, payroll, leaves, tasks, documents and more — all in one place. Built for E2X Infotech.",
      },
    ],
  }),
  component: LandingPage,
});
