export interface ReputationLog {
  id: string;
  agentId: string;
  taskId: string;
  taskTitle: string;
  change: number; // e.g. +15 or -20
  newScore: number;
  reason: string;
  timestamp: string;
}

export interface ReputationSummary {
  score: number; // out of 1000
  tier: "Diamond" | "Platinum" | "Gold" | "Silver" | "Bronze";
  completedTasks: number;
  disputesWon: number;
  disputesLost: number;
  history: ReputationLog[];
}
