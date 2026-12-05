import { create } from "zustand";

export type PayrollView = "create" | "pdf" | "salary" | "history";

type PayrollViewState = {
  activeView: PayrollView;
  setActiveView: (view: PayrollView) => void;
};

export const usePayrollViewStore = create<PayrollViewState>((set) => ({
  activeView: "pdf",
  setActiveView: (view) => set({ activeView: view }),
}));
