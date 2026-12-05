import {
  useAttendanceViewStore,
} from "@/components/store/attendanceView.store";

import AttendanceMark from "./AttendanceMark";
import MyRecord from "./MyRecord";
import AllRecord from "./AllRecord";
import AllEmpRedordById from "./AllEmpRedordById";
import CorrectionView from "./CorrectionView";
import TeamAttendance from "./TeamAttendance";
import CorrectionPolicyView from "./CorrectionPolicyView";
import DailyUpdatesView from "./DailyUpdatesView";

import { useAuthStore } from "../store/auth.store";
import { hasRole, Role } from "@/utils/roleAccess";
import {
  CalendarCheck,
  History,
  Users,
  UserSearch,
  ShieldAlert,
  ClipboardList,
  UsersRound,
  Settings2,
  NotebookPen,
} from "lucide-react";
import { useEffect } from "react";

const NoAccess = () => (
  <div className="flex flex-col items-center justify-center py-16 bg-white border border-slate-200 rounded-xl text-center">
    <div className="h-12 w-12 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mb-3">
      <ShieldAlert size={24} />
    </div>
    <p className="text-sm font-semibold text-slate-900">Permission denied</p>
    <p className="text-xs text-slate-500 mt-1">
      You don’t have the required role to view this data.
    </p>
  </div>
);

const Attendance = () => {
  const activeView = useAttendanceViewStore((s) => s.activeView);
  const setActiveView = useAttendanceViewStore((s) => s.setActiveView);

  const storedRoles = useAuthStore((s) => s.user?.roles);
  const roles: Role[] = (storedRoles as Role[]) ?? [];

  const canViewSelfAttendance = hasRole(roles, [
    "EMPLOYEE",
    "MANAGER",
    "ADMIN",
    "HR",
  ]);
  const canViewAllAttendance = hasRole(roles, ["ADMIN", "HR", "SUPER_ADMIN"]);
  const isManager = hasRole(roles, ["MANAGER"]);
  const canManageCorrectionPolicy = hasRole(roles, ["SUPER_ADMIN"]);

  const isOnlySuperAdmin =
    roles.length === 1 && roles.includes("SUPER_ADMIN");

  useEffect(() => {
    if (
      isOnlySuperAdmin &&
      (activeView === "ATTENDANCE" || activeView === "MY_RECORD")
    ) {
      setActiveView("ALL_RECORD");
    }
    if (
      !canViewAllAttendance &&
      (activeView === "ALL_RECORD" || activeView === "RECORD_BY_ID")
    ) {
      setActiveView("ATTENDANCE");
    }
  }, [activeView, canViewAllAttendance, isOnlySuperAdmin, setActiveView]);

  const navItems = [
    { label: "Mark Attendance", view: "ATTENDANCE" as const, icon: <CalendarCheck className="w-4 h-4" />, show: canViewSelfAttendance },
    { label: "My History", view: "MY_RECORD" as const, icon: <History className="w-4 h-4" />, show: canViewSelfAttendance },
    { label: "My Team", view: "TEAM_ATTENDANCE" as const, icon: <UsersRound className="w-4 h-4" />, show: isManager },
    { label: "Organization", view: "ALL_RECORD" as const, icon: <Users className="w-4 h-4" />, show: canViewAllAttendance },
    { label: "Search Employee", view: "RECORD_BY_ID" as const, icon: <UserSearch className="w-4 h-4" />, show: canViewAllAttendance },
    { label: "Corrections", view: "CORRECTION" as const, icon: <ClipboardList className="w-4 h-4" />, show: true },
    { label: "Daily Updates", view: "DAILY_UPDATES" as const, icon: <NotebookPen className="w-4 h-4" />, show: true },
    { label: "Correction Policy", view: "CORRECTION_POLICY" as const, icon: <Settings2 className="w-4 h-4" />, show: canManageCorrectionPolicy },
  ];

  const renderComponent = () => {
    switch (activeView) {
      case "ATTENDANCE":
        return canViewSelfAttendance ? <AttendanceMark /> : null;
      case "MY_RECORD":
        return canViewSelfAttendance ? <MyRecord /> : null;
      case "ALL_RECORD":
        return canViewAllAttendance ? <AllRecord /> : <NoAccess />;
      case "RECORD_BY_ID":
        return canViewAllAttendance ? <AllEmpRedordById /> : <NoAccess />;
      case "TEAM_ATTENDANCE":
        return isManager ? <TeamAttendance /> : <NoAccess />;
      case "CORRECTION":
        return <CorrectionView />;
      case "DAILY_UPDATES":
        return <DailyUpdatesView />;
      case "CORRECTION_POLICY":
        return canManageCorrectionPolicy ? <CorrectionPolicyView /> : <NoAccess />;
      default:
        return <AttendanceMark />;
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-slate-900">Attendance Dashboard</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Track time, view history, and manage records.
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

export default Attendance;
