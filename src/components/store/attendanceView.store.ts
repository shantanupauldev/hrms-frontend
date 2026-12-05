import { create } from "zustand";

export type AttendanceViewType = "ATTENDANCE" | "MY_RECORD" | "ALL_RECORD" | "RECORD_BY_ID" | "CORRECTION" | "TEAM_ATTENDANCE" | "CORRECTION_POLICY" | "DAILY_UPDATES";

type AttendanceViewState = {
  activeView: AttendanceViewType;
  setActiveView: (view: AttendanceViewType) => void;
};

export const useAttendanceViewStore = create<AttendanceViewState>((set) => ({
  activeView: "ATTENDANCE",
  setActiveView: (view) => set({ activeView: view }),
}));
