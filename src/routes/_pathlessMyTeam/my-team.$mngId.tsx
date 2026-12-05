import MyTeams from "@/components/MyTeams/MyTeams";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_pathlessMyTeam/my-team/$mngId")({
   loader: ({ params }) => params.mngId,
  component: RouteComponent,
});

function RouteComponent() {
  return <MyTeams/>
}
