import { create } from "zustand";

export type HolidayView = "holiday-list" | "create" | 'weekend' | 'shift' | 'birthday-template';

type HolidayViewState = {
  activeView: HolidayView;
  setActiveView: (view: HolidayView) => void;
};

export const useHolidayViewStore = create<HolidayViewState>((set) => ({
  activeView: "holiday-list",
  setActiveView: (view) => set({ activeView: view }),
}));
