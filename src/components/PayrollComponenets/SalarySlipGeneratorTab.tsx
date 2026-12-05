import { useState } from "react";

import {
  Layers3,
  History,
} from "lucide-react";
import MonthlySalarySlipV2 from "./V2/MonthlySalarySlipV2";
import PayrollPdf from "./PayrollPdf";

const SalarySlipGeneratorTab = () => {
  const [activeTab, setActiveTab] = useState<
    "new" | "old"
  >("new");

  return (
    <div className="space-y-4">
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="flex items-center p-2 gap-2">
          <button
            onClick={() =>
              setActiveTab("new")
            }
            className={`flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-semibold uppercase tracking-wide transition-all cursor-pointer  ${
              activeTab === "new"
                ? "bg-blue-600 text-white shadow-sm"
                : "bg-slate-100 text-slate-500 hover:bg-slate-200"
            }`}
          >
            <Layers3 size={15} />
            New Generator
          </button>

          <button
            onClick={() =>
              setActiveTab("old")
            }
            className={`flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-semibold uppercase tracking-wide transition-all cursor-pointer ${
              activeTab === "old"
                ? "bg-slate-700 text-white"
                : "bg-slate-100 text-slate-500 hover:bg-slate-200"
            }`}
          >
            <History size={15} />
            Old Generator
          </button>
        </div>
      </div>

      <div>
        {activeTab === "new" ? (
          <MonthlySalarySlipV2 />
        ) : (
          <PayrollPdf/>
        )}
      </div>
    </div>
  );
};

export default SalarySlipGeneratorTab;