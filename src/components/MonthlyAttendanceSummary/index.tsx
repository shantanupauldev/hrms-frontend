import {
  useMonthlySummaryStore,
  type MonthlySummaryTab,
} from "@/components/store/monthlySummaryView.store";
import ConfigTab from "./tabs/ConfigTab";
import SendPreviewTab from "./tabs/SendPreviewTab";
import LogsTab from "./tabs/LogsTab";
import RegisterTab from "./tabs/RegisterTab";
import { FiSettings, FiSend, FiList, FiGrid } from "react-icons/fi";

const TABS: { id: MonthlySummaryTab; label: string; icon: React.ReactNode }[] = [
  { id: "register", label: "Register", icon: <FiGrid className="w-4 h-4" /> },
  { id: "config", label: "Settings", icon: <FiSettings className="w-4 h-4" /> },
  { id: "send", label: "Send Email", icon: <FiSend className="w-4 h-4" /> },
  { id: "logs", label: "History", icon: <FiList className="w-4 h-4" /> },
];

const MonthlySummaryPage = () => {
  const { activeTab, setActiveTab } = useMonthlySummaryStore();

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-slate-900">Monthly Attendance</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          See everyone’s day-by-day attendance, and set up, send, and track the
          monthly summary emails.
        </p>
      </div>

      <div className="overflow-x-auto no-scrollbar">
        <nav className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg w-fit">
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`group flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? "bg-blue-600 text-white font-semibold"
                    : "text-slate-600 font-medium hover:bg-white hover:text-slate-900"
                }`}
              >
                <span
                  className={
                    active
                      ? "text-white"
                      : "text-slate-400 group-hover:text-slate-600"
                  }
                >
                  {tab.icon}
                </span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div>
        {activeTab === "register" && <RegisterTab />}
        {activeTab === "config" && <ConfigTab />}
        {activeTab === "send" && <SendPreviewTab />}
        {activeTab === "logs" && <LogsTab />}
      </div>
    </div>
  );
};

export default MonthlySummaryPage;
