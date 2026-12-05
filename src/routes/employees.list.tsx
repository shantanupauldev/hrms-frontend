import Emp from "@/components/EmployeeComponents/Emp";
import { createFileRoute } from "@tanstack/react-router";
import type { ViewType } from "@/components/EmployeeComponents/Emp";

const VALID_VIEWS: ViewType[] = ["employees", "managers", "experience"];

type EmployeesListSearch = {
  view?: ViewType;
};

export const Route = createFileRoute("/employees/list")({
  validateSearch: (search: Record<string, unknown>): EmployeesListSearch => ({
    view: VALID_VIEWS.includes(search.view as ViewType)
      ? (search.view as ViewType)
      : undefined,
  }),
  head: () => ({
    meta: [{ title: 'Employee List | Hr Space' }]
  }),
  component: EmployeesListComponent,
});

function EmployeesListComponent() {
  return <Emp />;
}
