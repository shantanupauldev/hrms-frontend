import { useState } from "react";
import { WalletCards, History } from "lucide-react";
import CreatePayroll from "./CreatePayroll";
import CreateSalaryStructureV2 from "./V2/CreateSalaryStructureV2";

const tabs = [
  {
    key: "new",
    label: "New Salary Structure",
    shortLabel: "New",
    icon: WalletCards,
  },
  {
    key: "old",
    label: "Old Salary Structure",
    shortLabel: "Old",
    icon: History,
  },
];

const SalaryStructure = () => {
  const [activeTab, setActiveTab] = useState<"new" | "old">("new");

  return (
    <div className="w-full">
      <div className="border-b border-slate-200 mb-4 md:mb-6">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;

            const isActive = activeTab === tab.key;

            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as "new" | "old")}
                className={`shrink-0 flex items-center gap-2 px-4 md:px-5 py-3 text-xs md:text-sm font-semibold uppercase tracking-wide border-b-2 transition-all whitespace-nowrap rounded-t-sm cursor-pointer
                ${
                  isActive
                    ? "border-blue-600 text-blue-600 bg-blue-50"
                    : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                }`}
              >
                <Icon size={15} />
                <span className="md:hidden">{tab.shortLabel}</span>
                <span className="hidden md:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="w-full overflow-hidden">
        {activeTab === "new" && <CreateSalaryStructureV2 />}

        {activeTab === "old" && <CreatePayroll />}
      </div>
    </div>
  );
};

export default SalaryStructure;
