import { createFileRoute } from "@tanstack/react-router";
import Team from "@/components/EmployeeComponents/Team";

export const Route = createFileRoute("/team/$teamId")({
  head: () => ({
    meta: [{ title: 'Team Managements | Hr Space' }]
  }),
  
  loader: ({ params }) => params.teamId,
  component: RouteComponent,
});

function RouteComponent() {
  return <Team />;
}
