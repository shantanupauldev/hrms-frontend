import { useEffect, useMemo } from "react";
import { useDocumentViewStore } from "../store/documentStore";
import UploadDocuments from "./UploadDocuments";
import MyDocuments from "./MyDocuments";
import AllDocuments from "./AllDocuments";
import { useAuthStore } from "@/components/store/auth.store";
import { FileUp, Files, ShieldCheck, Lock } from "lucide-react";

type ViewType = "UPLOAD" | "MY_DOCUMENTS" | "ALL_DOCUMENTS";
type Role = "EMPLOYEE" | "SUPER_ADMIN";

const DocumentPage = () => {
  const { activeView, setActiveView } = useDocumentViewStore();
  const user = useAuthStore((s) => s.user);

  const userRoles: Role[] = useMemo(() => {
    if (!user || !Array.isArray(user.roles)) return [];
    return user.roles.map((r: string) => r.toUpperCase() as Role);
  }, [user]);

  const isEmployee = userRoles.includes("EMPLOYEE");
  const isSuperAdmin = userRoles.includes("SUPER_ADMIN");

  useEffect(() => {
    if (isSuperAdmin && activeView !== "ALL_DOCUMENTS") {
      setActiveView("ALL_DOCUMENTS");
    } else if (isEmployee && activeView === "ALL_DOCUMENTS") {
      setActiveView("UPLOAD");
    }
  }, [isEmployee, isSuperAdmin, setActiveView]);

  const navItems = [
    { label: "Upload", view: "UPLOAD" as ViewType, icon: <FileUp className="w-4 h-4" />, show: isEmployee },
    { label: "My Documents", view: "MY_DOCUMENTS" as ViewType, icon: <Files className="w-4 h-4" />, show: isEmployee },
    { label: "Admin Review", view: "ALL_DOCUMENTS" as ViewType, icon: <ShieldCheck className="w-4 h-4" />, show: isSuperAdmin },
  ];

  const renderComponent = () => {
    if (isSuperAdmin && activeView === "ALL_DOCUMENTS") return <AllDocuments />;
    if (isEmployee) {
      if (activeView === "UPLOAD") return <UploadDocuments />;
      if (activeView === "MY_DOCUMENTS") return <MyDocuments />;
    }
    return (
      <div className="flex flex-col items-center justify-center py-16 bg-white border border-slate-200 rounded-xl">
        <div className="h-12 w-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mb-3">
          <Lock size={22} />
        </div>
        <p className="text-sm font-medium text-slate-600">Access restricted</p>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-slate-900">Document Management</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Upload, review, and verify employee documents.
        </p>
      </div>

      <div className="overflow-x-auto no-scrollbar">
        <nav className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg w-fit">
          {navItems
            .filter((item) => item.show)
            .map((item) => {
              const active = activeView === item.view;
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => setActiveView(item.view)}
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

export default DocumentPage;
