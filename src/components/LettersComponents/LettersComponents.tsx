import { FileText, History, Signature } from "lucide-react";
import {
  useLettersViewStore,
  type LettersView,
} from "@/components/store/lettersView.store";
import GenerateTab from "./tabs/GenerateTab";
import HistoryTab from "./tabs/HistoryTab";
import SignatureTab from "./tabs/SignatureTab";

const navItems: { label: string; view: LettersView; icon: React.ElementType }[] =
  [
    { label: "Generate Letter", view: "generate", icon: FileText },
    { label: "Letters History", view: "history", icon: History },
    { label: "Signature", view: "signature", icon: Signature },
  ];

const renderComponent = (view: LettersView) => {
  switch (view) {
    case "generate":
      return <GenerateTab />;
    case "history":
      return <HistoryTab />;
    case "signature":
      return <SignatureTab />;
  }
};

const LettersComponents = () => {
  const { activeView, setActiveView } = useLettersViewStore();

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-slate-900">HR Letters</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Experience certificates and NOCs with OTP-verified email dispatch.
        </p>
      </div>

      <div className="overflow-x-auto no-scrollbar">
        <nav className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg w-fit">
          {navItems.map(({ label, view, icon: Icon }) => {
            const active = activeView === view;
            return (
              <button
                key={view}
                type="button"
                onClick={() => setActiveView(view)}
                className={`group flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? "bg-blue-600 text-white font-semibold"
                    : "text-slate-600 font-medium hover:bg-white hover:text-slate-900"
                }`}
              >
                <Icon
                  size={16}
                  className={
                    active
                      ? "text-white"
                      : "text-slate-400 group-hover:text-slate-600"
                  }
                />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div>{renderComponent(activeView)}</div>
    </div>
  );
};

export default LettersComponents;
