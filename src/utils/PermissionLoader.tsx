import { useAuthStore } from "@/components/store/auth.store";
import { usePermissionStore } from "@/components/store/permission.store";
import { useUserPermissions } from "@/hooks/useRole";
import { useEffect } from "react";

export const PermissionLoader = ({ children }: any) => {
  const user = useAuthStore((s) => s.user);
  const setPermissions = usePermissionStore((s) => s.setPermissions);

  const { data } = useUserPermissions(user?.id);

  useEffect(() => {
    if (data) setPermissions(data);
  }, [data]);

  return children;
};