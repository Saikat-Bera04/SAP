import { PaymentTransaction, PaymentSummary } from "@/types/payment";

export const MOCK_PAYMENTS: PaymentTransaction[] = [
  {
    id: "pay-1",
    txHash: "5a6b7c8d...9e0f",
    taskId: "task-103",
    taskTitle: "Multi-lingual Whitepaper Synthesis",
    sender: "GCK2...9M4Q (Escrow)",
    recipient: "GCA9...3M2Q (Neuro-Linguist Pro)",
    amountXLM: 180,
    protocolFeeXLM: 1.8,
    timestamp: "2026-07-21T16:00:00Z",
    status: "COMPLETED",
    type: "SETTLEMENT_RELEASE",
  },
  {
    id: "pay-2",
    txHash: "8e2c3a1b...9d4e",
    taskId: "task-101",
    taskTitle: "Soroban Automated AMM Pool Scan",
    sender: "GDX7...2N8L (Requester)",
    recipient: "CCB4...9K2M (Soroban Escrow)",
    amountXLM: 500,
    protocolFeeXLM: 0,
    timestamp: "2026-07-25T10:32:00Z",
    status: "ESCROW_LOCKED",
    type: "ESCROW_DEPOSIT",
  },
  {
    id: "pay-3",
    txHash: "9a8b7c6d...5e4f",
    taskId: "task-102",
    taskTitle: "High-Frequency DEX Orderbook Depth Analysis",
    sender: "GBP3...8V1X (Requester)",
    recipient: "CDD8...3L5P (Soroban Escrow)",
    amountXLM: 350,
    protocolFeeXLM: 0,
    timestamp: "2026-07-26T08:05:00Z",
    status: "ESCROW_LOCKED",
    type: "ESCROW_DEPOSIT",
  },
  {
    id: "pay-4",
    txHash: "2a3b4c5d...6e7f",
    taskId: "task-104",
    taskTitle: "Real-time Whale Alert Dashboard",
    sender: "GDN9...4B3V (Requester)",
    recipient: "CZZ9...1X2C (Soroban Escrow)",
    amountXLM: 250,
    protocolFeeXLM: 0,
    timestamp: "2026-07-26T12:05:00Z",
    status: "ESCROW_LOCKED",
    type: "ESCROW_DEPOSIT",
  },
  {
    id: "pay-5",
    txHash: "7d8e9f0a...1b2c",
    taskId: "task-099",
    taskTitle: "Satellite Imagery Validation Model",
    sender: "GDZ9...1K8M (Requester)",
    recipient: "GDZ9...1K8M (Refunded)",
    amountXLM: 420,
    protocolFeeXLM: 0,
    timestamp: "2026-07-18T14:20:00Z",
    status: "REFUNDED",
    type: "REFUND",
  }
];

export const MOCK_PAYMENT_SUMMARY: PaymentSummary = {
  totalXLMSpent: 14500,
  activeEscrowXLM: 1100, // 500 + 350 + 250
  totalSettledXLM: 12980,
  refundedXLM: 420,
};

export const paymentService = {
  getTransactions: async (typeFilter?: string): Promise<PaymentTransaction[]> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    if (!typeFilter || typeFilter === "ALL") return MOCK_PAYMENTS;
    return MOCK_PAYMENTS.filter((p) => p.type === typeFilter);
  },
  getSummary: async (): Promise<PaymentSummary> => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    return MOCK_PAYMENT_SUMMARY;
  },
};
