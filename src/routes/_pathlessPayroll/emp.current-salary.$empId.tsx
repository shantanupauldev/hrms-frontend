import { createFileRoute } from "@tanstack/react-router";
import CurrentSalaryV2 from "@/components/PayrollComponenets/V2/CurrentSalaryV2";

export const Route = createFileRoute(
  "/_pathlessPayroll/emp/current-salary/$empId"
)({
  loader: ({ params }) => params.empId,
  component: RouteComponent,
});

function RouteComponent() {
  return <CurrentSalaryV2 />;
}
