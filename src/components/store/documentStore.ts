import { create } from "zustand";

export type DocumentViewType = "UPLOAD" | "MY_DOCUMENTS" | "ALL_DOCUMENTS";

type DocumentViewState = {
    activeView: DocumentViewType;
    setActiveView: (view: DocumentViewType) => void;
};

export const useDocumentViewStore = create<DocumentViewState>((set) => ({
    activeView: "UPLOAD",
    setActiveView: (view) => set({ activeView: view }),
}));