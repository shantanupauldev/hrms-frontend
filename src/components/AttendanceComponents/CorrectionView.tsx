import { useMemo, useState, type ReactNode } from "react";
import { useSelfEmpDetails } from "@/hooks/useEmp";
import { useAuthStore } from "@/components/store/auth.store";
import { hasRole, Role } from "@/utils/roleAccess";
import CorrectionRequestForm from "./CorrectionRequestForm";
import CorrectionList from "./CorrectionList";
import Spinner from "../ui/Spinner";
import { ClipboardList, FilePlus2, User, Users } from "lucide-react";

type Tab = "SUBMIT" | "MY" | "TEAM";

const CorrectionView = () => {
  const { data: emp, isLoading } = useSelfEmpDetails();
  const storedRoles = useAuthStore((s) => s.user?.roles);
  const roles: Role[] = (storedRoles as Role[]) ?? [];

  const employeeId: number | undefined = emp?.employee?.id;
  const managerId: number | undefined = emp?.employee?.id;

  const isEmployee = hasRole(roles, ["EMPLOYEE"]);
  const isManager = hasRole(roles, ["MANAGER"]);
  const isAdmin = hasRole(roles, ["ADMIN", "HR", "SUPER_ADMIN"]);

  const canSubmit = (isEmployee || isManager) && !!employeeId;
  const canReview = isManager || isAdmin;

  const TABS = useMemo(() => {
    const tabs: { label: string; tab: Tab; icon: ReactNode }[] = [];
    if (canSubmit) {
      tabs.push({ label: "Submit request", tab: "SUBMIT", icon: <FilePlus2 size={15} /> });
      tabs.push({ label: "My requests", tab: "MY", icon: <User size={15} /> });
    }
    if (canReview) {
      tabs.push({ label: "Team requests", tab: "TEAM", icon: <Users size={15} /> });
    }
    return tabs;
  }, [canSubmit, canReview]);

  const [activeTab, setActiveTab] = useState<Tab | null>(null);
  const resolvedTab = activeTab ?? TABS[0]?.tab ?? "SUBMIT";

  if (isLoading) return <Spinner />;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2.5">
        <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
          <ClipboardList size={18} />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Attendance corrections
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Submit or review clock-in / clock-out correction requests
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

      {resolvedTab === "SUBMIT" && canSubmit && (
        <CorrectionRequestForm employeeId={employeeId!} />
      )}

      {resolvedTab === "MY" && canSubmit && (
        <CorrectionList mode="MY" employeeId={employeeId} canAction={false} />
      )}

      {resolvedTab === "TEAM" &&
        canReview &&
        (isManager ? (
          <CorrectionList mode="TEAM" managerId={managerId} canAction={true} />
        ) : (
          <CorrectionList mode="ALL" canAction={true} />
        ))}
    </div>
  );
};

export default CorrectionView;
