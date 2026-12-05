import { FiPlusSquare, FiFileText, FiSend } from "react-icons/fi";
import { useTemplateStore } from "../store/template.store";
import CreateTemplates from "./CreateTemplates";
import GetAllTemplates from "./GetAllTemplates";
import CompletedInternsList from "./CompletedInternsList";

const TABS = [
  { id: "list", label: "Templates", icon: <FiFileText className="w-4 h-4" /> },
  { id: "create", label: "Create Template", icon: <FiPlusSquare className="w-4 h-4" /> },
  { id: "completed", label: "Dispatch Center", icon: <FiSend className="w-4 h-4" /> },
] as const;

const TemplatesEntry = () => {
  const { activeTab, setActiveTab } = useTemplateStore();

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-slate-900">Template Management</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Build certificate templates and issue them to completed interns.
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
        {activeTab === "create" && <CreateTemplates />}
        {activeTab === "list" && <GetAllTemplates />}
        {activeTab === "completed" && <CompletedInternsList />}
      </div>
    </div>
  );
};

export default TemplatesEntry;
