import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_pathlessMyTeam')({
  component: RouteComponent,
})

function RouteComponent() {
  return <Outlet/>
}
