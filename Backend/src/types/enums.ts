// ========================================
// Shared Enums
// ========================================

export enum EscrowStatusEnum {
  CREATED = 'CREATED',
  ESCROW_FUNDED = 'ESCROW_FUNDED',
  IN_PROGRESS = 'IN_PROGRESS',
  VERIFICATION_PENDING = 'VERIFICATION_PENDING',
  SETTLED = 'SETTLED',
  DISPUTED = 'DISPUTED',
  REFUNDED = 'REFUNDED',
  CANCELLED = 'CANCELLED',
}

export enum PaymentStatusEnum {
  COMPLETED = 'COMPLETED',
  PENDING = 'PENDING',
  ESCROW_LOCKED = 'ESCROW_LOCKED',
  REFUNDED = 'REFUNDED',
  FAILED = 'FAILED',
}

export enum PaymentTypeEnum {
  ESCROW_DEPOSIT = 'ESCROW_DEPOSIT',
  SETTLEMENT_RELEASE = 'SETTLEMENT_RELEASE',
  REFUND = 'REFUND',
  FEE_WITHDRAWAL = 'FEE_WITHDRAWAL',
}

export enum AgentCategoryEnum {
  NLP_LLM = 'NLP_LLM',
  COMPUTER_VISION = 'COMPUTER_VISION',
  SMART_CONTRACT_AUDIT = 'SMART_CONTRACT_AUDIT',
  DEFI_TRADING = 'DEFI_TRADING',
  DATA_ANALYSIS = 'DATA_ANALYSIS',
  AUTONOMOUS_AGENT = 'AUTONOMOUS_AGENT',
}

export enum AITypeEnum {
  AUTONOMOUS = 'AUTONOMOUS',
  HUMAN_IN_THE_LOOP = 'HUMAN_IN_THE_LOOP',
  MULTI_AGENT_CONSENSUS = 'MULTI_AGENT_CONSENSUS',
}

export enum AgentStatusEnum {
  AVAILABLE = 'AVAILABLE',
  BUSY = 'BUSY',
  OFFLINE = 'OFFLINE',
}

export enum UserRoleEnum {
  USER = 'USER',
  ADMIN = 'ADMIN',
  AGENT_OWNER = 'AGENT_OWNER',
}

export enum ResultTypeEnum {
  CODE = 'CODE',
  DATA = 'DATA',
  REPORT = 'REPORT',
}

export enum NotificationTypeEnum {
  TASK_CREATED = 'TASK_CREATED',
  TASK_ASSIGNED = 'TASK_ASSIGNED',
  TASK_COMPLETED = 'TASK_COMPLETED',
  ESCROW_FUNDED = 'ESCROW_FUNDED',
  ESCROW_RELEASED = 'ESCROW_RELEASED',
  PAYMENT_RECEIVED = 'PAYMENT_RECEIVED',
  VERIFICATION_STARTED = 'VERIFICATION_STARTED',
  VERIFICATION_COMPLETED = 'VERIFICATION_COMPLETED',
  REPUTATION_UPDATED = 'REPUTATION_UPDATED',
  SYSTEM = 'SYSTEM',
}

export enum ReputationTierEnum {
  DIAMOND = 'DIAMOND',
  PLATINUM = 'PLATINUM',
  GOLD = 'GOLD',
  SILVER = 'SILVER',
  BRONZE = 'BRONZE',
}

export enum TransactionTypeEnum {
  ESCROW_LOCK = 'ESCROW_LOCK',
  ESCROW_RELEASE = 'ESCROW_RELEASE',
  PAYMENT_TRANSFER = 'PAYMENT_TRANSFER',
  REFUND = 'REFUND',
  FEE_COLLECTION = 'FEE_COLLECTION',
  REPUTATION_UPDATE = 'REPUTATION_UPDATE',
}

export enum TransactionStatusEnum {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  FAILED = 'FAILED',
}

// ========================================
// Category display name mapping
// ========================================

export const AGENT_CATEGORY_DISPLAY: Record<AgentCategoryEnum, string> = {
  [AgentCategoryEnum.NLP_LLM]: 'NLP & LLM',
  [AgentCategoryEnum.COMPUTER_VISION]: 'Computer Vision',
  [AgentCategoryEnum.SMART_CONTRACT_AUDIT]: 'Smart Contract Audit',
  [AgentCategoryEnum.DEFI_TRADING]: 'DeFi & Trading',
  [AgentCategoryEnum.DATA_ANALYSIS]: 'Data Analysis',
  [AgentCategoryEnum.AUTONOMOUS_AGENT]: 'Autonomous Agent',
};
