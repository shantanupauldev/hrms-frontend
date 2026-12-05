import EmpById from "@/components/EmployeeComponents/EmpById";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_pathlessUser/emp/$empId")({
  loader: ({ params }) => params.empId,
  component: RouteComponent,
});

function RouteComponent() {
  return <EmpById/>
}
