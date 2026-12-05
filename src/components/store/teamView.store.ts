import { create } from "zustand";

type TeamView = "MyTeamLeaves" | "TeamForManager";

interface TeamViewState {
  activeView: TeamView;
  setActiveView: (view: TeamView) => void;
}

export const useTeamViewStore = create<TeamViewState>((set) => ({
  activeView: "MyTeamLeaves",
  setActiveView: (view) => set({ activeView: view }),
}));
