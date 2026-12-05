import { useState } from "react";

import { FileClock, Sparkles } from "lucide-react";

import AllSalary from "./AllSalary";
import AllSalaryV2 from "./V2/AllSalaryV2";

const ViewAllSalaryTab = () => {
  const [activeTab, setActiveTab] = useState<"old" | "new">("new");

  return (
    <div className="space-y-4">
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="flex items-center gap-2 p-3 bg-white border-b border-slate-100">
          <button
            onClick={() => setActiveTab("new")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wide transition-all cursor-pointer ${
              activeTab === "new"
                ? "bg-blue-600 text-white shadow-sm"
                : "bg-slate-100 text-slate-500 hover:bg-slate-200"
            }`}
          >
            <Sparkles size={14} />
            All Salary
            <span
              className={`px-1.5 py-0.5 rounded text-[9px] font-semibold uppercase ${
                activeTab === "new"
                  ? "bg-white/20 text-white"
                  : "bg-blue-100 text-blue-700"
              }`}
            >
              New
            </span>
          </button>

          <button
            onClick={() => setActiveTab("old")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wide transition-all cursor-pointer ${
              activeTab === "old"
                ? "bg-slate-700 text-white"
                : "bg-slate-100 text-slate-500 hover:bg-slate-200"
            }`}
          >
            <FileClock size={14} />
            All Salary
            <span
              className={`px-1.5 py-0.5 rounded text-[9px] font-semibold uppercase ${
                activeTab === "old"
                  ? "bg-white/20 text-white"
                  : "bg-slate-200 text-slate-700"
              }`}
            >
              Old
            </span>
          </button>
        </div>
      </div>

      <div>{activeTab === "new" ? <AllSalaryV2 /> : <AllSalary />}</div>
    </div>
  );
};

export default ViewAllSalaryTab;
