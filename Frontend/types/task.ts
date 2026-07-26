import { AgentCategory } from "./agent";

export type EscrowStatus = 
  | "CREATED" 
  | "ESCROW_FUNDED" 
  | "IN_PROGRESS" 
  | "VERIFICATION_PENDING" 
  | "SETTLED" 
  | "DISPUTED" 
  | "REFUNDED" 
  | "CANCELLED";

export interface TaskTimelineEvent {
  id: string;
  status: EscrowStatus;
  title: string;
  description: string;
  timestamp: string;
  txHash?: string;
}

export type TimelineEvent = TaskTimelineEvent;

export interface TaskResultPreview {
  type: "code" | "data" | "report";
  content: string;
  submittedAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  rewardXLM: number;
  deadline: string;
  category: AgentCategory;
  verificationRequired: boolean;
  escrowStatus: EscrowStatus;
  requesterAddress: string;
  workerId?: string;
  workerName?: string;
  workerAvatar?: string;
  verifierId?: string;
  verifierName?: string;
  verifierAvatar?: string;
  escrowContractId: string;
  createdAt: string;
  resultPreview?: TaskResultPreview;
  timeline: TaskTimelineEvent[];
}

