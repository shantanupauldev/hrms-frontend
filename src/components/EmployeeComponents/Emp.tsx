import React from "react";
import { useNavigate, useSearch } from "@tanstack/react-router";
import AllEmp from "./AllEmp";
import AllManager from "./AllManager";
import EmployeeExperience from "./EmployeeExperience";
import { useAuthStore } from "@/components/store/auth.store";
import { hasRole, Role } from "@/utils/roleAccess";
import { Users, Briefcase, History } from "lucide-react";

export type ViewType = "employees" | "managers" | "experience";

const Emp = () => {
  const { view } = useSearch({ from: "/employees/list" });
  const navigate = useNavigate({ from: "/employees/list" });
  const activeView: ViewType = view ?? "employees";
  const setActiveView = (next: ViewType) =>
    navigate({ search: { view: next }, replace: false });

  const storedRoles = useAuthStore((s) => s.user?.roles);
  const roles: Role[] = (storedRoles as Role[]) ?? [];
  const isSuperAdmin = hasRole(roles, ["SUPER_ADMIN"]);

  const navItems: { label: string; view: ViewType; icon: React.ReactNode }[] = [
    { label: "Employees", view: "employees", icon: <Users className="w-4 h-4" /> },
    { label: "Managers", view: "managers", icon: <Briefcase className="w-4 h-4" /> },
    ...(isSuperAdmin
      ? [{ label: "Work Duration", view: "experience" as ViewType, icon: <History className="w-4 h-4" /> }]
      : []),
  ];

  const renderComponent = () => {
    switch (activeView) {
      case "managers":
        return <AllManager />;
      case "experience":
        return <EmployeeExperience />;
      case "employees":
      default:
        return <AllEmp />;
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-slate-900">Employee Management</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Add, view, and manage employees and organizational roles.
        </p>
      </div>

      <div className="overflow-x-auto no-scrollbar">
        <nav className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg w-fit">
          {navItems.map((item) => {
            const isActive = activeView === item.view;
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => setActiveView(item.view)}
                className={`group flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-blue-600 text-white font-semibold"
                    : "text-slate-600 font-medium hover:bg-white hover:text-slate-900"
                }`}
              >
                <span className={isActive ? "text-white" : "text-slate-400 group-hover:text-slate-600"}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div>{renderComponent()}</div>
    </div>
  );
};

export default Emp;
