export interface SmartContract {
  id: string;
  name: string;
  address: string;
  network: "Stellar Pubnet" | "Stellar Testnet" | "Soroban Futurenet";
  version: string;
  status: "Active" | "Paused" | "Deprecated";
  totalTransactions: number;
  totalVolumeXLM: number;
  deployedAt: string;
  description: string;
}
