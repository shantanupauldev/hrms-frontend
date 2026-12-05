import { create } from "zustand";

export type MonthlySummaryTab = "config" | "send" | "logs" | "register";

interface MonthlySummaryStore {
  activeTab: MonthlySummaryTab;
  setActiveTab: (tab: MonthlySummaryTab) => void;

  triggerMonth: number;
  triggerYear: number;
  triggerEmployeeId: string;
  triggerForce: boolean;
  setTriggerMonth: (m: number) => void;
  setTriggerYear: (y: number) => void;
  setTriggerEmployeeId: (id: string) => void;
  setTriggerForce: (f: boolean) => void;

  logsEmpFilter: string;
  showFailedOnly: boolean;
  logsMonthFilter: number | null;
  logsYearFilter: number | null;
  setLogsEmpFilter: (id: string) => void;
  setShowFailedOnly: (v: boolean) => void;
  setLogsMonthFilter: (m: number | null) => void;
  setLogsYearFilter: (y: number | null) => void;
}

const now = new Date();

export const useMonthlySummaryStore = create<MonthlySummaryStore>((set) => ({
  activeTab: "register",
  setActiveTab: (tab) => set({ activeTab: tab }),

  triggerMonth: now.getMonth() + 1,
  triggerYear: now.getFullYear(),
  triggerEmployeeId: "",
  triggerForce: false,
  setTriggerMonth: (triggerMonth) => set({ triggerMonth }),
  setTriggerYear: (triggerYear) => set({ triggerYear }),
  setTriggerEmployeeId: (triggerEmployeeId) => set({ triggerEmployeeId }),
  setTriggerForce: (triggerForce) => set({ triggerForce }),

  logsEmpFilter: "",
  showFailedOnly: false,
  logsMonthFilter: null,
  logsYearFilter: null,
  setLogsEmpFilter: (logsEmpFilter) => set({ logsEmpFilter }),
  setShowFailedOnly: (showFailedOnly) => set({ showFailedOnly }),
  setLogsMonthFilter: (logsMonthFilter) => set({ logsMonthFilter }),
  setLogsYearFilter: (logsYearFilter) => set({ logsYearFilter }),
}));
