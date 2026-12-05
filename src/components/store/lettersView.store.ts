import { create } from "zustand";

export type LettersView = "generate" | "history" | "signature";

type LettersViewState = {
  activeView: LettersView;
  setActiveView: (view: LettersView) => void;
};

export const useLettersViewStore = create<LettersViewState>((set) => ({
  activeView: "generate",
  setActiveView: (view) => set({ activeView: view }),
}));
