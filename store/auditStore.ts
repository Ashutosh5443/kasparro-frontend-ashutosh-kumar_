import { create } from "zustand";

interface AuditState {
  selectedModuleId: string;
  setModule: (id: string) => void;
}

export const useAuditStore = create<AuditState>((set) => ({
  selectedModuleId: "content", // Default to first module
  setModule: (id) => set({ selectedModuleId: id }),
}));