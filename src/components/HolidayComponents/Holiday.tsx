import HolidayList from "./HolidayList";
import CreateHoliday from "./CreateHoliday";
import { useAuthStore } from "@/components/store/auth.store";
import { hasRole, Role } from "@/utils/roleAccess";
import {
  useHolidayViewStore,
  HolidayView,
} from "@/components/store/holidayView.store";
import { CalendarDays, Clock, PlusCircle, ShieldAlert, Cake } from "lucide-react";
import { TbCalendarWeek } from "react-icons/tb";
import WeekendManagement from "../WeekendManagements/WeekendManagement";
import ShiftManagement from "./ShiftManagement";
import BirthdayTemplateSettings from "./BirthdayTemplateSettings";

const NoAccess = () => (
  <div className="flex flex-col items-center justify-center py-16 bg-white border border-slate-200 rounded-xl text-center">
    <div className="h-12 w-12 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mb-3">
      <ShieldAlert size={24} />
    </div>
    <p className="text-sm font-semibold text-slate-900">Restricted access</p>
    <p className="text-xs text-slate-500 mt-1">
      You don’t have the permissions required for this section.
    </p>
  </div>
);

const Holiday = () => {
  const activeView = useHolidayViewStore((s) => s.activeView);
  const setActiveView = useHolidayViewStore((s) => s.setActiveView);
  const storedRoles = useAuthStore((s) => s.user?.roles);
  const roles: Role[] = (storedRoles as Role[]) ?? [];
  const canCreateHoliday = hasRole(roles, ["SUPER_ADMIN", "ADMIN", "HR"]);
  const canManageBirthdayTemplate = hasRole(roles, ["SUPER_ADMIN"]);
  const safeView: HolidayView =
    activeView === "create" && !canCreateHoliday ? "holiday-list" : activeView;

  const navItems = [
    { label: "Holiday List", view: "holiday-list" as HolidayView, icon: <CalendarDays className="w-4 h-4" />, show: true },
    { label: "Create Holiday", view: "create" as HolidayView, icon: <PlusCircle className="w-4 h-4" />, show: canCreateHoliday },
    { label: "Weekend", view: "weekend" as HolidayView, icon: <TbCalendarWeek className="w-4 h-4" />, show: canCreateHoliday },
    { label: "Shifts", view: "shift" as HolidayView, icon: <Clock className="w-4 h-4" />, show: canCreateHoliday },
    { label: "Birthday Template", view: "birthday-template" as HolidayView, icon: <Cake className="w-4 h-4" />, show: canManageBirthdayTemplate },
  ];

  const renderComponent = () => {
    switch (safeView) {
      case "holiday-list":
        return <HolidayList />;
      case "create":
        return canCreateHoliday ? <CreateHoliday /> : <NoAccess />;
      case "weekend":
        return canCreateHoliday ? <WeekendManagement /> : <NoAccess />;
      case "shift":
        return canCreateHoliday ? <ShiftManagement /> : <NoAccess />;
      case "birthday-template":
        return canManageBirthdayTemplate ? (
          <BirthdayTemplateSettings />
        ) : (
          <NoAccess />
        );
      default:
        return <HolidayList />;
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-slate-900">Holiday Management</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Manage public holidays, weekends, shifts, and calendar events.
        </p>
      </div>

      <div className="overflow-x-auto no-scrollbar">
        <nav className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg w-fit">
          {navItems
            .filter((item) => item.show)
            .map((item) => {
              const isActive = safeView === item.view;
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

export default Holiday;
