import { useMemo, useState, type ReactNode } from "react";
import { useSelfEmpDetails } from "@/hooks/useEmp";
import { useAuthStore } from "@/components/store/auth.store";
import { hasRole, Role } from "@/utils/roleAccess";
import DailyUpdatesList from "./DailyUpdatesList";
import Spinner from "../ui/Spinner";
import { NotebookPen, User, Users } from "lucide-react";

type Tab = "MINE" | "TEAM";

const DailyUpdatesView = () => {
  const { data: emp, isLoading } = useSelfEmpDetails();
  const storedRoles = useAuthStore((s) => s.user?.roles);
  const roles: Role[] = (storedRoles as Role[]) ?? [];

  const employeeId: number | undefined = emp?.employee?.id;
  const managerId: number | undefined = emp?.employee?.id;

  const isEmployee = hasRole(roles, ["EMPLOYEE"]);
  const isManager = hasRole(roles, ["MANAGER"]);
  const isAdmin = hasRole(roles, ["ADMIN", "HR", "SUPER_ADMIN"]);

  const canOwn = (isEmployee || isManager) && !!employeeId;
  const canReview = isManager || isAdmin;

  const TABS = useMemo(() => {
    const tabs: { label: string; tab: Tab; icon: ReactNode }[] = [];
    if (canOwn)
      tabs.push({ label: "My updates", tab: "MINE", icon: <User size={15} /> });
    if (canReview)
      tabs.push({ label: "Team updates", tab: "TEAM", icon: <Users size={15} /> });
    return tabs;
  }, [canOwn, canReview]);

  const [activeTab, setActiveTab] = useState<Tab | null>(null);
  const resolvedTab = activeTab ?? TABS[0]?.tab ?? "MINE";

  if (isLoading) return <Spinner />;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2.5">
        <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
          <NotebookPen size={18} />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Daily task updates
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Daily task summaries submitted at clock-out
          </p>
        </div>
      </div>

      {TABS.length > 1 && (
        <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg w-fit overflow-x-auto no-scrollbar">
          {TABS.map((item) => (
            <button
              key={item.tab}
              onClick={() => setActiveTab(item.tab)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm transition-colors cursor-pointer whitespace-nowrap ${
                resolvedTab === item.tab
                  ? "bg-blue-600 text-white font-semibold"
                  : "text-slate-600 font-medium hover:bg-white hover:text-slate-900"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
      )}

      {resolvedTab === "MINE" && canOwn && (
        <DailyUpdatesList mode="MY" employeeId={employeeId} />
      )}

      {resolvedTab === "TEAM" &&
        canReview &&
        (isManager ? (
          <DailyUpdatesList mode="TEAM" managerId={managerId} />
        ) : (
          <DailyUpdatesList mode="ALL" />
        ))}
    </div>
  );
};

export default DailyUpdatesView;
