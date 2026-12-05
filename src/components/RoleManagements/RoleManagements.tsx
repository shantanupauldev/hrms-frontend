import { useAuthStore } from "../store/auth.store";
import { hasRole, Role } from "@/utils/roleAccess";
import { RoleViewType, useRoleViewStore } from "../store/RoleViews.store";

import CreateRole from "./CreateRole";
import AllRole from "./AllRole";
import RolePermission from "./RolePermission";
import AllPermission from "./AllPermission";
import UserPermissionViewer from "./UserPermissionViewer";
import DevicePolicySettings from "./DevicePolicySettings";

import {
  ShieldPlus,
  ShieldCheck,
  Key,
  Lock,
  UserSearch,
  ShieldAlert,
  Smartphone,
} from "lucide-react";

const RoleManagements = () => {
  const activeView = useRoleViewStore((s) => s.activeView);
  const setActiveView = useRoleViewStore((s) => s.setActiveView);

  const storedRoles = useAuthStore((s) => s.user?.roles);
  const roles: Role[] = (storedRoles as Role[]) ?? [];
  const isSuperAdmin = hasRole(roles, ["SUPER_ADMIN"]);

  const navItems: {
    label: string;
    view: RoleViewType;
    icon: React.ReactNode;
  }[] = [
    { label: "Create", view: "CREATE_ROLE", icon: <ShieldPlus className="w-4 h-4" /> },
    { label: "Roles", view: "ALL_ROLE", icon: <ShieldCheck className="w-4 h-4" /> },
    { label: "Permissions", view: "ALL_PERMISSION", icon: <Key className="w-4 h-4" /> },
    { label: "Mapping", view: "ROLE_PERMISSION", icon: <Lock className="w-4 h-4" /> },
    { label: "Audit", view: "USER_PERMISSION_VIEW", icon: <UserSearch className="w-4 h-4" /> },
    { label: "Devices", view: "DEVICE_POLICY", icon: <Smartphone className="w-4 h-4" /> },
  ];

  const renderComponent = () => {
    switch (activeView) {
      case "CREATE_ROLE":
        return <CreateRole />;
      case "ALL_ROLE":
        return <AllRole />;
      case "ALL_PERMISSION":
        return <AllPermission />;
      case "ROLE_PERMISSION":
        return <RolePermission />;
      case "USER_PERMISSION_VIEW":
        return <UserPermissionViewer />;
      case "DEVICE_POLICY":
        return <DevicePolicySettings />;
      default:
        return <AllRole />;
    }
  };

  if (!isSuperAdmin) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-4">
        <div className="bg-white border border-slate-200 p-8 rounded-xl text-center max-w-sm">
          <div className="h-12 w-12 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto mb-4">
            <ShieldAlert size={24} />
          </div>
          <h2 className="text-sm font-semibold text-slate-900">Access denied</h2>
          <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
            Administrative privileges are required to manage roles and
            permissions. This attempt has been logged.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-slate-900">Security Admin</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Manage roles, permissions, role–permission mapping, and device
          restrictions.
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

export default RoleManagements;
