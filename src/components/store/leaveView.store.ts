import { create } from "zustand";

export type LeaveView = "create" | "my" | "all" | "update" | "myallleaves";

type LeaveViewState = {
  activeView: LeaveView;

  setActiveView: (view: LeaveView) => void;
};

export const useLeaveViewStore = create<LeaveViewState>((set) => ({
  activeView: "create",

  setActiveView: (view) => set({ activeView: view }),
}));
