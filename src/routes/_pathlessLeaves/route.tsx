import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_pathlessLeaves")({
  component: RouteComponent,
});

function RouteComponent() {
  return <Outlet />;
}
