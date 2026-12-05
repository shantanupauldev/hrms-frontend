import { createFileRoute } from '@tanstack/react-router'
import MyTracking from '@/components/Tracker/MyTracking'

export const Route = createFileRoute('/mytracking')({
    component: RouteComponent,
})

function RouteComponent() {
    return <MyTracking />
}
