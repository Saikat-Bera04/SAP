import { create } from "zustand";
import { stellarService, StellarAccountInfo } from "@/services/stellar.service";

interface WalletState {
  address: string | null;
  balanceXLM: number;
  network: string;
  isConnecting: boolean;
  walletType: string | null;
  error: string | null;
  connect: (type?: "Freighter" | "Albedo" | "xBull" | "Testnet Mock") => Promise<void>;
  disconnect: () => void;
  depositXLM: (amount: number) => void;
  withdrawXLM: (amount: number) => void;
}

export const useWalletStore = create<WalletState>((set, get) => ({
  address: "GBX7...2A9KTEST", // Default connected in mock mode for instant demo satisfaction
  balanceXLM: 12500.0,
  network: "Stellar Pubnet",
  isConnecting: false,
  walletType: "Freighter",
  error: null,

  connect: async (type = "Freighter") => {
    set({ isConnecting: true, error: null });
    try {
      let info: StellarAccountInfo;
      if (type === "Freighter") {
        const hasFreighter = await stellarService.checkFreighterInstalled();
        if (hasFreighter) {
          info = await stellarService.connectFreighter();
        } else {
          // Fallback to mock if extension is not installed
          info = await stellarService.connectMockWallet("Testnet Mock");
        }
      } else {
        info = await stellarService.connectMockWallet(type as any);
      }
      set({
        address: info.address,
        balanceXLM: info.balanceXLM,
        network: info.network,
        walletType: type,
        isConnecting: false,
      });
    } catch (err: any) {
      set({
        error: err.message || "Failed to connect wallet",
        isConnecting: false,
      });
    }
  },

  disconnect: () => {
    set({
      address: null,
      balanceXLM: 0,
      walletType: null,
      error: null,
    });
  },

  depositXLM: (amount: number) => {
    set((state) => ({ balanceXLM: state.balanceXLM + amount }));
  },

  withdrawXLM: (amount: number) => {
    const current = get().balanceXLM;
    if (current < amount) return;
    set({ balanceXLM: current - amount });
  },
}));
