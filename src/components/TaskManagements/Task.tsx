import { useAuthStore } from "../store/auth.store";
import { hasRole, Role } from "@/utils/roleAccess";
import { TaskViewType, useTaskViewStore } from "../store/TaskViews.store";
import CreateTask from "./CreateTask";
import MyTask from "./MyTask";
import AllTask from "./AllTask";
import ManagerTaskDashboard from "./ManagerTaskDashboard";
import EmployeeAnalyticsScreen from "./EmployeeAnalyticsScreen";

import {
  LayoutDashboard,
  PlusCircle,
  UserCheck,
  Layers,
  BarChart3,
  ShieldAlert,
} from "lucide-react";
import { useEffect } from "react";

const Unauthorized = () => (
  <div className="flex flex-col items-center justify-center py-16 bg-white border border-slate-200 rounded-xl text-center">
    <div className="h-12 w-12 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mb-3">
      <ShieldAlert size={24} />
    </div>
    <p className="text-sm font-semibold text-slate-900">Access restricted</p>
    <p className="text-xs text-slate-500 mt-1 max-w-sm">
      You don’t have the permissions for this work area. Contact your manager for
      access.
    </p>
  </div>
);

const Task = () => {
  const activeView = useTaskViewStore((s) => s.activeView);
  const setActiveView = useTaskViewStore((s) => s.setActiveView);
  const storedRoles = useAuthStore((s) => s.user?.roles);
  const roles: Role[] = (storedRoles as Role[]) ?? [];
  const canManageTask = hasRole(roles, ["SUPER_ADMIN", "ADMIN", "MANAGER"]);
  const canViewAllTask = hasRole(roles, ["SUPER_ADMIN", "ADMIN", "HR"]);
  const canViewMyTask = hasRole(roles, ["EMPLOYEE"]);

  const isOnlySuperAdmin =
    roles.length === 1 && roles.includes("SUPER_ADMIN");

  useEffect(() => {
    if (isOnlySuperAdmin && activeView === "MY_TASK") {
      setActiveView("ALL_TASK");
    }
    if (
      !isOnlySuperAdmin &&
      (activeView === "ALL_TASK" ||
        activeView === "ANALYTICS" ||
        activeView === "DASHBOARD" ||
        activeView === "CREATE") &&
      !canManageTask &&
      !canViewAllTask
    ) {
      setActiveView("MY_TASK");
    }
  }, [
    isOnlySuperAdmin,
    activeView,
    canManageTask,
    canViewAllTask,
    setActiveView,
  ]);

  const renderComponent = () => {
    switch (activeView) {
      case "DASHBOARD":
        return canManageTask ? <ManagerTaskDashboard /> : <Unauthorized />;
      case "CREATE":
        return canManageTask ? <CreateTask /> : <Unauthorized />;
      case "MY_TASK":
        return canViewMyTask ? <MyTask /> : <Unauthorized />;
      case "ALL_TASK":
        return canViewAllTask ? <AllTask /> : <Unauthorized />;
      case "ANALYTICS":
        return canViewAllTask ? <EmployeeAnalyticsScreen /> : <Unauthorized />;
      default:
        return <Unauthorized />;
    }
  };

  const navItems = [
    { label: "Overview", view: "DASHBOARD" as TaskViewType, icon: <LayoutDashboard className="w-4 h-4" />, show: canManageTask },
    { label: "New Task", view: "CREATE" as TaskViewType, icon: <PlusCircle className="w-4 h-4" />, show: canManageTask },
    { label: "My Assignments", view: "MY_TASK" as TaskViewType, icon: <UserCheck className="w-4 h-4" />, show: canViewMyTask },
    { label: "All Records", view: "ALL_TASK" as TaskViewType, icon: <Layers className="w-4 h-4" />, show: canViewAllTask },
    { label: "Performance Insights", view: "ANALYTICS" as TaskViewType, icon: <BarChart3 className="w-4 h-4" />, show: canViewAllTask },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-slate-900">Work Center</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Delegate work, track progress, and review performance.
        </p>
      </div>

      <div className="overflow-x-auto no-scrollbar">
        <nav className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg w-fit">
          {navItems
            .filter((item) => item.show)
            .map((item) => {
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
                  <span
                    className={
                      isActive
                        ? "text-white"
                        : "text-slate-400 group-hover:text-slate-600"
                    }
                  >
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

export default Task;
