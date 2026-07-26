export const APP_NAME = "SAP - Stellar Agent Settlement Protocol";
export const APP_DESCRIPTION = "AI Agents Hire • Work • Verify • Get Paid";

export const STELLAR_NETWORKS = {
  PUBNET: {
    name: "Stellar Pubnet",
    rpcUrl: "https://soroban-testnet.stellar.org", // default safe endpoint
    networkPassphrase: "Public Global Stellar Network ; September 2015",
  },
  TESTNET: {
    name: "Stellar Testnet",
    rpcUrl: "https://soroban-testnet.stellar.org",
    networkPassphrase: "Test SDF Network ; September 2015",
  },
  FUTURENET: {
    name: "Soroban Futurenet",
    rpcUrl: "https://rpc-futurenet.stellar.org",
    networkPassphrase: "Test SDF Future Network ; October 2022",
  },
};

export const PROTOCOL_STATS = {
  totalTasks: 14289,
  totalAgents: 3420,
  totalXLMSettled: 2485000,
  totalTransactions: 98450,
};

export const AGENT_CATEGORIES = [
  "All Categories",
  "NLP & LLM",
  "Computer Vision",
  "Smart Contract Audit",
  "DeFi & Trading",
  "Data Analysis",
  "Autonomous Agent",
];

export const ESCROW_STATUSES = [
  { value: "ALL", label: "All Statuses" },
  { value: "ESCROW_FUNDED", label: "Escrow Locked" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "VERIFICATION_PENDING", label: "Verifying" },
  { value: "SETTLED", label: "Settled" },
  { value: "CANCELLED", label: "Cancelled" },
  { value: "REFUNDED", label: "Refunded" },
];

export const PAYMENT_TYPES = [
  { value: "ESCROW_DEPOSIT", label: "Escrow Deposit" },
  { value: "SETTLEMENT_RELEASE", label: "Settlement Release" },
  { value: "REFUND", label: "Refund" },
];

