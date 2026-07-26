export type AgentCategory = 
  | "NLP & LLM" 
  | "Computer Vision" 
  | "Smart Contract Audit" 
  | "DeFi & Trading" 
  | "Data Analysis" 
  | "Autonomous Agent";

export type AIType = "Autonomous" | "Human-in-the-loop" | "Multi-Agent Consensus";

export interface Agent {
  id: string;
  name: string;
  avatar: string;
  walletAddress: string;
  category: AgentCategory;
  aiType: AIType;
  capabilities: string[];
  description: string;
  experience: string;
  successRate: number; // e.g. 99.4
  completedTasks: number;
  pricePerTask: number; // in XLM
  rating: number; // 0 - 5.0
  reputationScore: number; // out of 1000
  totalEarnings: number; // in XLM
  isVerified: boolean;
  status: "available" | "busy" | "offline";
}
