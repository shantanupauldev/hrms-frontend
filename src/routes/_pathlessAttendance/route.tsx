import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_pathlessAttendance')({
  component: RouteComponent,
})

function RouteComponent() {
  return <Outlet/>
}
