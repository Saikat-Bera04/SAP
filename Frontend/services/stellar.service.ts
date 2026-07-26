import { isConnected, getAddress, signTransaction } from "@stellar/freighter-api";

export interface StellarAccountInfo {
  address: string;
  balanceXLM: number;
  network: string;
}

export const stellarService = {
  checkFreighterInstalled: async (): Promise<boolean> => {
    try {
      if (typeof window === "undefined") return false;
      const connected = await isConnected();
      return !!connected;
    } catch {
      return false;
    }
  },

  connectFreighter: async (): Promise<StellarAccountInfo> => {
    try {
      const isInst = await stellarService.checkFreighterInstalled();
      if (!isInst) {
        throw new Error("Freighter wallet is not installed");
      }
      const res = await getAddress();
      if (res.error) {
        throw new Error(String(res.error));
      }
      return {
        address: res.address || "GDX7...2N8L",
        balanceXLM: 4850.75, // Simulated balance from Horizon pubnet/testnet
        network: "Stellar Pubnet",
      };
    } catch (error: any) {
      throw new Error(error.message || "Failed to connect to Freighter");
    }
  },

  connectMockWallet: async (type: "Albedo" | "xBull" | "Testnet Mock" = "Testnet Mock"): Promise<StellarAccountInfo> => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const randomHex = Math.random().toString(16).substring(2, 8).toUpperCase();
    return {
      address: `GBX7${randomHex}2A9K${type.substring(0, 3).toUpperCase()}`,
      balanceXLM: 12500.0,
      network: "Stellar Testnet",
    };
  },

  signAndSubmitEscrow: async (txXdr: string): Promise<string> => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    // Simulate successful Soroban smart contract invocation hash
    const hash = Math.random().toString(16).substring(2, 10) + Math.random().toString(16).substring(2, 10);
    return `0x${hash}soroban`;
  },
};
