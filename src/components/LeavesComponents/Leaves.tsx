import { JSX } from "react";

import CreateLeave from "./CreateLeave";
import AllLeaves from "./AllLeaves";
import UpdateLeave from "./UpdateLeave";
import MyAllLeaves from "./MyAllLeaves";

import { useAuthStore } from "@/components/store/auth.store";

import {
  useLeaveViewStore,
  LeaveView,
} from "@/components/store/leaveView.store";

import { FilePlus, History, Settings, Users } from "lucide-react";

import Unauthorized from "../Constants/Unauthorized";

type Role = "SUPER_ADMIN" | "ADMIN" | "HR" | "MANAGER" | "EMPLOYEE";

type NavItem = {
  label: string;
  view: LeaveView;
  icon: JSX.Element;
  show: boolean;
};

const Leaves = () => {
  const activeView = useLeaveViewStore((s) => s.activeView);
  const setActiveView = useLeaveViewStore((s) => s.setActiveView);

  const storedRoles = useAuthStore((s) => s.user?.roles);
  const roles: Role[] = (storedRoles as Role[]) ?? [];

  const canManageLeaves =
    roles.includes("SUPER_ADMIN") ||
    roles.includes("ADMIN") ||
    roles.includes("HR");

  const navItems: NavItem[] = [
    { label: "Apply Leave", view: "create", icon: <FilePlus className="w-4 h-4" />, show: true },
    { label: "My History", view: "myallleaves", icon: <History className="w-4 h-4" />, show: true },
    { label: "Update Leave", view: "update", icon: <Settings className="w-4 h-4" />, show: canManageLeaves },
    { label: "All Requests", view: "all", icon: <Users className="w-4 h-4" />, show: canManageLeaves },
  ];

  const renderComponent = () => {
    switch (activeView) {
      case "create":
        return <CreateLeave />;
      case "myallleaves":
        return <MyAllLeaves />;
      case "all":
        return canManageLeaves ? <AllLeaves /> : <Unauthorized />;
      case "update":
        return canManageLeaves ? <UpdateLeave /> : <Unauthorized />;
      default:
        return <CreateLeave />;
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-slate-900">Leave Management</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Request time off, track balances, and manage organizational leave.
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

export default Leaves;
