import { Outlet, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_pathlessLetters')({
  component: Layout,
})

function Layout() {
  return <Outlet />
}