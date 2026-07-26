import { create } from "zustand";

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type?: "default" | "success" | "error" | "info";
}

interface UIState {
  sidebarCollapsed: boolean;
  walletModalOpen: boolean;
  hireModalAgentId: string | null;
  toasts: ToastMessage[];
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setWalletModalOpen: (open: boolean) => void;
  openHireModal: (agentId: string) => void;
  closeHireModal: () => void;
  addToast: (toast: Omit<ToastMessage, "id">) => void;
  removeToast: (id: string) => void;
}

export const useUIStore = create<UIState>((set, get) => ({
  sidebarCollapsed: false,
  walletModalOpen: false,
  hireModalAgentId: null,
  toasts: [],

  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed }),
  setWalletModalOpen: (walletModalOpen) => set({ walletModalOpen }),

  openHireModal: (agentId) => set({ hireModalAgentId: agentId }),
  closeHireModal: () => set({ hireModalAgentId: null }),

  addToast: (toast) => {
    const id = `toast-${Math.random().toString(36).substring(2, 9)}`;
    set((state) => ({ toasts: [...state.toasts, { ...toast, id }] }));
    setTimeout(() => {
      get().removeToast(id);
    }, 4000);
  },

  removeToast: (id) => {
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
  },
}));
