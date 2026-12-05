import MyTeamLeaves from "./MyTeamLeaves";
import TeamForManager from "./TeamForManager";
import { useTeamViewStore } from "@/components/store/teamView.store";
import { Users, ClipboardList, Users2 } from "lucide-react";

const TABS = [
  { label: "Leave requests", view: "MyTeamLeaves", icon: ClipboardList },
  { label: "Team roster", view: "TeamForManager", icon: Users2 },
] as const;

const MyTeams = () => {
  const { activeView, setActiveView } = useTeamViewStore();

  const renderComponent = () => {
    switch (activeView) {
      case "MyTeamLeaves":
        return <MyTeamLeaves />;
      case "TeamForManager":
        return <TeamForManager />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2.5">
        <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
          <Users size={18} />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Team management
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Review leave requests and manage your direct reports
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg w-fit overflow-x-auto no-scrollbar">
        {TABS.map((tab) => (
          <button
            key={tab.view}
            onClick={() => setActiveView(tab.view)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm transition-colors cursor-pointer whitespace-nowrap ${
              activeView === tab.view
                ? "bg-blue-600 text-white font-semibold"
                : "text-slate-600 font-medium hover:bg-white hover:text-slate-900"
            }`}
          >
            <tab.icon size={15} />
            {tab.label}
          </button>
        ))}
      </div>

      {renderComponent()}
    </div>
  );
};

export default MyTeams;
