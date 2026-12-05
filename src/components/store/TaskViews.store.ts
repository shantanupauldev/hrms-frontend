import { create } from "zustand";

export type TaskViewType =
  | "DASHBOARD"
  | "CREATE"
  | "MY_TASK"
  | "ALL_TASK"
  | "ANALYTICS";

type TaskViewState = {
  activeView: TaskViewType;
  setActiveView: (view: TaskViewType) => void;
};

export const useTaskViewStore = create<TaskViewState>((set) => ({
  activeView: "MY_TASK",
  setActiveView: (view) => set({ activeView: view }),
}));