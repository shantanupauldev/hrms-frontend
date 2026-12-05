import { create } from 'zustand';

type TemplateView = 'create' | 'list' | 'completed';

interface TemplateStore {
  activeTab: TemplateView;
  setActiveTab: (tab: TemplateView) => void;
}

export const useTemplateStore = create<TemplateStore>((set) => ({
  activeTab: 'list', 
  setActiveTab: (tab) => set({ activeTab: tab }),
}));