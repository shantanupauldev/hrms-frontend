import { createFileRoute } from "@tanstack/react-router";
import ShowMonthlyRecord from "@/components/AttendanceComponents/ShowMonthlyRecord";

export const Route = createFileRoute("/attendance-record-monthly/$empId")({
  loader: ({ params }) => params.empId,
  component: RouteComponent,
});

function RouteComponent() {
  return <ShowMonthlyRecord />;
}
