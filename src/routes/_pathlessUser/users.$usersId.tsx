import ShowUserById from "@/components/UserComponents/ShowUserById";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_pathlessUser/users/$usersId")({
  loader: ({ params }) => params.usersId,
  component: RouteComponent,
});

function RouteComponent() {
  return <ShowUserById />;
}
