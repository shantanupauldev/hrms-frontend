import { create } from "zustand";

export type RoleViewType =
  | "CREATE_ROLE"
  | "ALL_ROLE"
  | "ALL_PERMISSION"
  | "ROLE_PERMISSION"
  | "ASSIGN_USER_ROLE"
  | "USER_PERMISSION_VIEW"
  | "DEVICE_POLICY";

type RoleViewState = {
  activeView: RoleViewType;
  setActiveView: (view: RoleViewType) => void;
};

export const useRoleViewStore = create<RoleViewState>((set) => ({
  activeView: "CREATE_ROLE",
  setActiveView: (view) => set({ activeView: view }),
}));