import { createFileRoute } from "@tanstack/react-router";
import LogsMain from "@/components/LogsManagements/LogsMain";

export const Route = createFileRoute("/logs-managements")({
  component: RouteComponent,
});

function RouteComponent() {
  return <LogsMain />;
}
