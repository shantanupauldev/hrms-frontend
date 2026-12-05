import { useState, type ReactNode } from "react";
import { ShieldCheck, Users, IndianRupee } from "lucide-react";
import CorrectionPolicySettings from "./CorrectionPolicySettings";
import CorrectionPolicyEmployeeConfig from "./CorrectionPolicyEmployeeConfig";
import CorrectionPenaltiesList from "./CorrectionPenaltiesList";

type Tab = "POLICY" | "EMPLOYEE_CONFIG" | "PENALTIES";

const TABS: { label: string; tab: Tab; icon: ReactNode }[] = [
  { label: "Correction policy", tab: "POLICY", icon: <ShieldCheck size={15} /> },
  {
    label: "Per-employee config",
    tab: "EMPLOYEE_CONFIG",
    icon: <Users size={15} />,
  },
  { label: "Correction penalties", tab: "PENALTIES", icon: <IndianRupee size={15} /> },
];

const CorrectionPolicyView = () => {
  const [activeTab, setActiveTab] = useState<Tab>("POLICY");

  return (
    <div className="space-y-4">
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
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>

      {activeTab === "POLICY" && <CorrectionPolicySettings />}
      {activeTab === "EMPLOYEE_CONFIG" && <CorrectionPolicyEmployeeConfig />}
      {activeTab === "PENALTIES" && <CorrectionPenaltiesList />}
    </div>
  );
};

export default CorrectionPolicyView;
