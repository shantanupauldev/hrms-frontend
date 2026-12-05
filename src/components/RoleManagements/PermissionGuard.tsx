import { hasPermission } from "@/utils/permissionGuard";
import { usePermissionStore } from "../store/permission.store";

const PermissionGuard = ({ permission, children }: any) => {
  const permissions = usePermissionStore((s) => s.permissions);

  if (!hasPermission(permissions, permission)) return null;

  return children;
};

export default PermissionGuard;