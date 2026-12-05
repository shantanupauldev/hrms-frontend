import { useState } from "react";
import { WalletCards, History } from "lucide-react";
import CurrentSalary from "./CurrentSalary";
import CurrentSalaryV2 from "./V2/CurrentSalaryV2";

const tabs = [
  {
    key: "new",
    label: "New Salary Structure",
    icon: WalletCards,
  },
  {
    key: "old",
    label: "Old Salary Structure",
    icon: History,
  },
];

const CurrentSalaryTabs = () => {
  const [activeTab, setActiveTab] = useState<"new" | "old">("new");

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 border-b border-slate-200 mb-6 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as "new" | "old")}
              className={`flex items-center gap-2 px-5 py-3 text-sm font-bold uppercase tracking-wide border-b-2 transition-all whitespace-nowrap
                ${
                  isActive
                    ? "border-blue-600 text-blue-600 bg-blue-50"
                    : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                }`}
            >
              <Icon size={16} />

              {tab.label}
            </button>
          );
        })}
      </div>
      <div>
        {activeTab === "new" && <CurrentSalaryV2 />}
        {activeTab === "old" && <CurrentSalary />}
      </div>
    </div>
  );
};

export default CurrentSalaryTabs;
