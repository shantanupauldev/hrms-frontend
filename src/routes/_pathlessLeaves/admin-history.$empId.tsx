import { createFileRoute } from '@tanstack/react-router'
import AllLeavehistory from '@/components/LeavesComponents/AllLeavehistory'

export const Route = createFileRoute('/_pathlessLeaves/admin-history/$empId')({
  loader: ({ params }) => params.empId,
  component: RouteComponent,
})

function RouteComponent() {
  return <AllLeavehistory/>
}
