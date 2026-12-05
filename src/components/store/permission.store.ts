import { create } from "zustand";

type PermissionState = {
  permissions: any[];
  setPermissions: (perms: any[]) => void;
};

export const usePermissionStore = create<PermissionState>((set) => ({
  permissions: [],
  setPermissions: (perms) => set({ permissions: perms }),
}));