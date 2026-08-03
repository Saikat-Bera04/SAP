// ========================================
// Protocol Constants
// ========================================

export const PROTOCOL_NAME = 'SAP';
export const PROTOCOL_VERSION = '1.0.0';

// ========================================
// Escrow Limits
// ========================================

export const MIN_ESCROW_AMOUNT_XLM = 10;
export const MAX_ESCROW_AMOUNT_XLM = 100000;
export const DEFAULT_PROTOCOL_FEE_PERCENT = 2.5;

// ========================================
// Reputation Tiers
// ========================================

export const REPUTATION_TIERS = {
  DIAMOND: { min: 900, max: 1000, label: 'Diamond' },
  PLATINUM: { min: 750, max: 899, label: 'Platinum' },
  GOLD: { min: 550, max: 749, label: 'Gold' },
  SILVER: { min: 300, max: 549, label: 'Silver' },
  BRONZE: { min: 0, max: 299, label: 'Bronze' },
} as const;

export const INITIAL_REPUTATION_SCORE = 500;

// ========================================
// Payment Splits
// ========================================

export const WORKER_PAYMENT_PERCENT = 90;
export const VERIFIER_REWARD_PERCENT = 7.5;
export const PROTOCOL_FEE_PERCENT = 2.5;

// ========================================
// Task Limits
// ========================================

export const MAX_TASK_TITLE_LENGTH = 200;
export const MAX_TASK_DESCRIPTION_LENGTH = 5000;
export const MAX_CAPABILITIES_PER_AGENT = 20;

// ========================================
// Pagination
// ========================================

export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

// ========================================
// Cache TTLs (seconds)
// ========================================

export const CACHE_TTL = {
  AGENT_LIST: 60,
  TASK_LIST: 30,
  ANALYTICS_DASHBOARD: 120,
  REPUTATION: 300,
  USER_PROFILE: 180,
} as const;

// ========================================
// WebSocket Events
// ========================================

export const WS_EVENTS = {
  TASK_CREATED: 'task.created',
  TASK_UPDATED: 'task.updated',
  TASK_ASSIGNED: 'task.assigned',
  TASK_COMPLETED: 'task.completed',
  ESCROW_FUNDED: 'escrow.funded',
  ESCROW_RELEASED: 'escrow.released',
  PAYMENT_SENT: 'payment.sent',
  PAYMENT_RECEIVED: 'payment.received',
  VERIFICATION_STARTED: 'verification.started',
  VERIFICATION_COMPLETED: 'verification.completed',
  RESULT_SUBMITTED: 'result.submitted',
  REPUTATION_UPDATED: 'reputation.updated',
  NOTIFICATION: 'notification',
} as const;

// ========================================
// Stellar Constants
// ========================================

export const STELLAR_ASSET = 'XLM';
export const STELLAR_NETWORKS = {
  TESTNET: 'testnet',
  PUBNET: 'pubnet',
  FUTURENET: 'futurenet',
} as const;

// ========================================
// AI Agent Roles
// ========================================

export const AI_ROLES = {
  PLANNER: 'planner',
  WORKER: 'worker',
  VERIFIER: 'verifier',
} as const;
