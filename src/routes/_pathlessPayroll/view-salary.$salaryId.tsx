import { createFileRoute } from '@tanstack/react-router'
import ViewSalaryByIdV2 from '@/components/PayrollComponenets/V2/ViewSalaryByIdV2'
export const Route = createFileRoute('/_pathlessPayroll/view-salary/$salaryId')(
  {
      loader: ({ params }) => params.salaryId,
    component: RouteComponent,
  },
)

function RouteComponent() {
  return <ViewSalaryByIdV2/>
}
