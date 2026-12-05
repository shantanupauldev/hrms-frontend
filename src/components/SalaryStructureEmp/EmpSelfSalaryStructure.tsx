import { useState } from "react";
import { Wallet, Receipt, History } from "lucide-react";

import EmpCurrentSalaryStructure from "./EmpCurrentSalaryStructure";
import EmpShowAllSalary from "./EmpShowAllSalary";
import SalaryForEmp from "./SalaryForEmp";

type Tab = "current" | "all-salary" | "salary";

const TABS: { label: string; tab: Tab; icon: typeof Wallet; badge?: string }[] = [
  { label: "Salary structure", tab: "current", icon: Wallet },
  { label: "Salary slips", tab: "all-salary", icon: Receipt, badge: "New" },
  { label: "Old salary slips", tab: "salary", icon: History },
];

const EmpSelfSalaryStructure = () => {
  const [activeTab, setActiveTab] = useState<Tab>("current");

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2.5">
        <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
          <Wallet size={18} />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Salary structure
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Your compensation breakdown and payslip history
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg w-fit overflow-x-auto no-scrollbar">
        {TABS.map((item) => (
          <button
            key={item.tab}
            onClick={() => setActiveTab(item.tab)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === item.tab
                ? "bg-blue-600 text-white font-semibold"
                : "text-slate-600 font-medium hover:bg-white hover:text-slate-900"
            }`}
          >
            <item.icon size={15} />
            {item.label}
            {item.badge && (
              <span
                className={`px-1.5 py-0.5 rounded-full text-[9px] font-semibold uppercase ${
                  activeTab === item.tab
                    ? "bg-white/20 text-white"
                    : "bg-blue-50 text-blue-600"
                }`}
              >
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="w-full overflow-hidden">
        {activeTab === "current" && <EmpCurrentSalaryStructure />}
        {activeTab === "all-salary" && <EmpShowAllSalary />}
        {activeTab === "salary" && <SalaryForEmp />}
      </div>
    </div>
  );
};

export default EmpSelfSalaryStructure;
