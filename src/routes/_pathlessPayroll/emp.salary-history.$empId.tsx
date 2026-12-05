import { createFileRoute } from "@tanstack/react-router";
import SalaryHistoryV2 from "@/components/PayrollComponenets/V2/SalaryHistoryV2";

export const Route = createFileRoute(
  "/_pathlessPayroll/emp/salary-history/$empId"
)({
  loader: ({ params }) => params.empId,
  component: RouteComponent,
});

function RouteComponent() {
  return <SalaryHistoryV2 />;
}
