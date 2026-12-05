import ProfileCard from "@/components/UserComponents/ProfileCard";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/(profile)/profile")({
  ssr: false,

  head: () => ({
    meta: [
      {
        title: "Profile | Hr Space",
      },
      {
        name: "description",
        content:
          "View and manage your employee profile, personal information, and account details in Hr Space.",
      },
      {
        name: "robots",
        content: "noindex, nofollow",
      },

      {
        property: "og:title",
        content: "Profile | Hr Space",
      },
      {
        property: "og:description",
        content:
          "Employee profile and account management dashboard in Hr Space.",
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
        content: "Profile | Hr Space",
      },
      {
        name: "twitter:description",
        content:
          "Employee profile and account management dashboard in Hr Space.",
      },
    ],

    links: [
      {
        rel: "canonical",
        href: "https://e2xhub.e2xinfotech.in/profile",
      },
    ],
  }),

  component: RouteComponent,
});

function RouteComponent() {
  return <ProfileCard />;
}