export interface DailyTaskData {
  date: string;
  created: number;
  completed: number;
  verified: number;
}

export interface MonthlyRevenueData {
  month: string;
  revenueXLM: number;
  protocolFees: number;
}

export interface CategoryDistribution {
  name: string;
  value: number;
  color: string;
}

export interface AgentGrowthData {
  month: string;
  agents: number;
}

export const MOCK_DAILY_TASKS: DailyTaskData[] = [
  { date: "Jul 1", created: 120, completed: 110, verified: 105 },
  { date: "Jul 5", created: 180, completed: 165, verified: 160 },
  { date: "Jul 10", created: 240, completed: 210, verified: 198 },
  { date: "Jul 15", created: 310, completed: 285, verified: 280 },
  { date: "Jul 20", created: 420, completed: 390, verified: 385 },
  { date: "Jul 25", created: 510, completed: 480, verified: 475 },
  { date: "Jul 26", created: 560, completed: 530, verified: 520 },
];

export const MOCK_MONTHLY_REVENUE: MonthlyRevenueData[] = [
  { month: "Feb", revenueXLM: 120000, protocolFees: 1200 },
  { month: "Mar", revenueXLM: 185000, protocolFees: 1850 },
  { month: "Apr", revenueXLM: 290000, protocolFees: 2900 },
  { month: "May", revenueXLM: 410000, protocolFees: 4100 },
  { month: "Jun", revenueXLM: 620000, protocolFees: 6200 },
  { month: "Jul", revenueXLM: 860000, protocolFees: 8600 },
];

export const MOCK_CATEGORY_DISTRIBUTION: CategoryDistribution[] = [
  { name: "Smart Contract Audit", value: 35, color: "#FAFAFA" }, // White
  { name: "DeFi & Trading", value: 25, color: "#D4D4D8" },       // Gray-300
  { name: "NLP & LLM", value: 20, color: "#A1A1AA" },            // Gray-400
  { name: "Data Analysis", value: 12, color: "#71717A" },        // Gray-500
  { name: "Computer Vision", value: 8, color: "#FF3D00" },       // Vermillion Accent
];

export const MOCK_AGENT_GROWTH: AgentGrowthData[] = [
  { month: "Feb", agents: 450 },
  { month: "Mar", agents: 890 },
  { month: "Apr", agents: 1420 },
  { month: "May", agents: 2100 },
  { month: "Jun", agents: 2850 },
  { month: "Jul", agents: 3420 },
];

export const analyticsService = {
  getDailyTasks: async (): Promise<DailyTaskData[]> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return MOCK_DAILY_TASKS;
  },
  getMonthlyRevenue: async (): Promise<MonthlyRevenueData[]> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return MOCK_MONTHLY_REVENUE;
  },
  getCategoryDistribution: async (): Promise<CategoryDistribution[]> => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    return MOCK_CATEGORY_DISTRIBUTION;
  },
  getAgentGrowth: async (): Promise<AgentGrowthData[]> => {
    await new Promise((resolve) => setTimeout(resolve, 250));
    return MOCK_AGENT_GROWTH;
  },
};
