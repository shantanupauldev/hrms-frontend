import { createFileRoute } from '@tanstack/react-router'
import ViewSalaryById from '@/components/PayrollComponenets/ViewSalaryById'
export const Route = createFileRoute('/_pathlessPayroll/view-salary-v1/$salaryId')(
  {
      loader: ({ params }) => params.salaryId,
    component: RouteComponent,
  },
)

function RouteComponent() {
  return <ViewSalaryById/>
}
