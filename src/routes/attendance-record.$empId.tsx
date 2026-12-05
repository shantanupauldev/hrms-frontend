import ShowRecordsById from "@/components/AttendanceComponents/ShowRecordsById";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/attendance-record/$empId")({
  loader: ({ params }) => params.empId,
  component: RouteComponent,
});

function RouteComponent() {
  return <ShowRecordsById />;
}
