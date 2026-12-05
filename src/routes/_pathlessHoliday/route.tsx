import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_pathlessHoliday")({
  component: RouteComponent,
});

function RouteComponent() {
  return <Outlet/>
}
