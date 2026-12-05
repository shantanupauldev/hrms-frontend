import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/holidays')({
   head: () => ({
    meta: [{ title: 'Holiday List | Hr Space' }]
  }),
  component: HolidaysComponent,
})

function HolidaysComponent() {
  return <div>Hello Holidays </div>
}
