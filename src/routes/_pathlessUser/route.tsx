import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_pathlessUser')({
  component: RouteComponent,
})

function RouteComponent() {
  return <Outlet/>
}
