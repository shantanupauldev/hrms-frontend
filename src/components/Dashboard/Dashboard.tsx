import { useMemo } from "react";
import CompanyAttendanceGraph from "./CompanyAttendanceGraph";
import EmpAttendancegraph from "./EmpAttendancegraph";
import HolidayDashboard from "./HolidayDashboard";
import OnLeaveWidget from "./OnLeaveWidget";
import { useAuthStore } from "@/components/store/auth.store";
import TodayBirthdayWidget from "../Constants/TodayBirthdayWidget";
import UpcomingBirthdayWidget from "../Constants/UpcomingBirthdayWidget";
type Role = "SUPER_ADMIN" | "ADMIN" | "HR" | "MANAGER" | "EMPLOYEE";

const Dashboard = () => {
  const storedUser = useAuthStore((s) => s.user);
  const userRoles: Role[] = useMemo(() => {
    if (!storedUser || !Array.isArray(storedUser.roles)) {
      return [];
    }
    return storedUser.roles.map((role: string) => role.toUpperCase() as Role);
  }, [storedUser]);

  const isEmployee = userRoles.includes("EMPLOYEE");
  const isAdminUser =
    userRoles.includes("SUPER_ADMIN") ||
    userRoles.includes("ADMIN") ||
    userRoles.includes("HR");

  return (
    <div className="grid grid-cols-12 gap-4">
      {isAdminUser && (
        <div className="col-span-12 xl:col-span-4">
          <div className="h-full">
            <CompanyAttendanceGraph />
          </div>
        </div>
      )}

      {isEmployee && (
        <div className="col-span-12 xl:col-span-4">
          <div className="h-full">
            <EmpAttendancegraph />
          </div>
        </div>
      )}

      <div className="col-span-12 xl:col-span-4">
        <div className="flex flex-col gap-4 h-full">
          <div className="flex-1">
            <HolidayDashboard />
          </div>
          <div className="shrink-0">
            <TodayBirthdayWidget />
          </div>
        </div>
      </div>
      <div className="col-span-12 xl:col-span-4">
        <div className="h-full">
          <UpcomingBirthdayWidget />
        </div>
      </div>

      <div className="col-span-12">
        <OnLeaveWidget />
      </div>
    </div>
  );
};

export default Dashboard;
