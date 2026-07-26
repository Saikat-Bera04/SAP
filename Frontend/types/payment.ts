export type PaymentStatus = "COMPLETED" | "PENDING" | "ESCROW_LOCKED" | "REFUNDED" | "FAILED";

export interface PaymentTransaction {
  id: string;
  txHash: string;
  taskId: string;
  taskTitle: string;
  sender: string;
  recipient: string;
  amountXLM: number;
  protocolFeeXLM: number;
  timestamp: string;
  status: PaymentStatus;
  type: "ESCROW_DEPOSIT" | "SETTLEMENT_RELEASE" | "REFUND" | "FEE_WITHDRAWAL";
}

export interface PaymentSummary {
  totalXLMSpent: number;
  activeEscrowXLM: number;
  totalSettledXLM: number;
  refundedXLM: number;
}
