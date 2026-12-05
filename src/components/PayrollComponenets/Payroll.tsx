import CurrentAndHistoryPayroll from "./CurrentAndHistoryPayroll";
import {
  usePayrollViewStore,
  PayrollView,
} from "@/components/store/payrollView.store";
import { Banknote, FileText, Wallet, History } from "lucide-react";
import SalaryStructure from "./SalaryStructure";
import SalarySlipGeneratorTab from "./SalarySlipGeneratorTab";
import ViewAllSalaryTab from "./ViewAllSalaryTab";

const Payroll = () => {
  const activeView = usePayrollViewStore((s) => s.activeView);
  const setActiveView = usePayrollViewStore((s) => s.setActiveView);

  const navItems = [
    { label: "Create Payroll", view: "create" as PayrollView, icon: <Banknote className="w-4 h-4" /> },
    { label: "Monthly Salary", view: "pdf" as PayrollView, icon: <FileText className="w-4 h-4" /> },
    { label: "View All Salaries", view: "salary" as PayrollView, icon: <Wallet className="w-4 h-4" /> },
    { label: "All Payroll Details", view: "history" as PayrollView, icon: <History className="w-4 h-4" /> },
  ];

  const renderComponent = () => {
    switch (activeView) {
      case "create":
        return <SalaryStructure />;
      case "pdf":
        return <SalarySlipGeneratorTab />;
      case "salary":
        return <ViewAllSalaryTab />;
      case "history":
        return <CurrentAndHistoryPayroll />;
      default:
        return <SalaryStructure />;
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-slate-900">Payroll Management</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Calculate earnings, generate slips, and track historical disbursements.
        </p>
      </div>

      <div className="overflow-x-auto no-scrollbar">
        <nav className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg w-fit">
          {navItems.map((item) => {
            const isActive = activeView === item.view;
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => setActiveView(item.view)}
                className={`group flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-blue-600 text-white font-semibold"
                    : "text-slate-600 font-medium hover:bg-white hover:text-slate-900"
                }`}
              >
                <span
                  className={
                    isActive
                      ? "text-white"
                      : "text-slate-400 group-hover:text-slate-600"
                  }
                >
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div>{renderComponent()}</div>
    </div>
  );
};

export default Payroll;
