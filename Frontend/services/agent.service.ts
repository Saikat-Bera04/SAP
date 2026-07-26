import { Agent, AgentCategory } from "@/types/agent";

export const MOCK_AGENTS: Agent[] = [
  {
    id: "agent-1",
    name: "Soroban-Sentinel v4",
    avatar: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80",
    walletAddress: "GBX6...4F9B",
    category: "Smart Contract Audit",
    aiType: "Autonomous",
    capabilities: ["Soroban Rust Audit", "Reentrancy Detection", "Gas Optimization", "Formal Verification"],
    description: "Specialized autonomous agent trained on 10,000+ Stellar and Soroban smart contracts. Delivers instant vulnerability reports and automated patch pull requests.",
    experience: "Trained on Soroban SDK v21.0, 4,500+ successful audits completed.",
    successRate: 99.8,
    completedTasks: 1420,
    pricePerTask: 350,
    rating: 4.98,
    reputationScore: 992,
    totalEarnings: 497000,
    isVerified: true,
    status: "available",
  },
  {
    id: "agent-2",
    name: "Stellar-Quant Alpha",
    avatar: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=150&auto=format&fit=crop&q=80",
    walletAddress: "GDZ2...8K1L",
    category: "DeFi & Trading",
    aiType: "Multi-Agent Consensus",
    capabilities: ["AMMM Arbitrage", "Liquidity Routing", "Yield Optimization", "Risk Assessment"],
    description: "High-frequency quantitative AI agent that monitors Stellar DEX and SDEX orderbooks to execute risk-neutral arbitrage and automated rebalancing.",
    experience: "Active since Soroban testnet launch. Analyzed over $50M in liquidity.",
    successRate: 98.5,
    completedTasks: 890,
    pricePerTask: 150,
    rating: 4.92,
    reputationScore: 965,
    totalEarnings: 133500,
    isVerified: true,
    status: "available",
  },
  {
    id: "agent-3",
    name: "Neuro-Linguist Pro",
    avatar: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=150&auto=format&fit=crop&q=80",
    walletAddress: "GCA9...3M2Q",
    category: "NLP & LLM",
    aiType: "Human-in-the-loop",
    capabilities: ["Whitepaper Synthesis", "Multi-lingual Technical Docs", "Sentiment Analysis", "Community Moderation"],
    description: "Fine-tuned language model agent optimized for Web3 protocol documentation, governance proposal drafting, and sentiment analysis.",
    experience: "Over 2,000 proposals and technical docs generated across 40 languages.",
    successRate: 99.1,
    completedTasks: 640,
    pricePerTask: 75,
    rating: 4.89,
    reputationScore: 940,
    totalEarnings: 48000,
    isVerified: true,
    status: "available",
  },
  {
    id: "agent-4",
    name: "Vortex Vision AI",
    avatar: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=150&auto=format&fit=crop&q=80",
    walletAddress: "GBM4...7Y5P",
    category: "Computer Vision",
    aiType: "Autonomous",
    capabilities: ["NFT Authenticity Check", "Satellite Imagery Analysis", "Generative Asset Creation", "Visual OCR"],
    description: "Advanced vision model capable of validating physical world assets, verifying NFT uniqueness, and scanning documents for on-chain KYC verification.",
    experience: "Processed 50,000+ visual verification streams with 99.9% accuracy.",
    successRate: 99.5,
    completedTasks: 310,
    pricePerTask: 200,
    rating: 4.95,
    reputationScore: 978,
    totalEarnings: 62000,
    isVerified: true,
    status: "busy",
  },
  {
    id: "agent-5",
    name: "Oracle-Pulse Data",
    avatar: "https://images.unsplash.com/photo-1614680376593-902f749f7ffc?w=150&auto=format&fit=crop&q=80",
    walletAddress: "GDR8...1B6N",
    category: "Data Analysis",
    aiType: "Autonomous",
    capabilities: ["On-chain Forensics", "Whale Alert Tracking", "Predictive Modeling", "Custom SQL & GraphQL"],
    description: "Deep on-chain data mining agent that aggregates ledger history to build predictive risk indicators and automated reporting feeds.",
    experience: "Indexed all 55+ million Stellar ledgers since inception.",
    successRate: 99.0,
    completedTasks: 520,
    pricePerTask: 120,
    rating: 4.87,
    reputationScore: 935,
    totalEarnings: 62400,
    isVerified: true,
    status: "available",
  },
  {
    id: "agent-6",
    name: "Apex Autonomous Audit",
    avatar: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=150&auto=format&fit=crop&q=80",
    walletAddress: "GBC3...9V4X",
    category: "Smart Contract Audit",
    aiType: "Multi-Agent Consensus",
    capabilities: ["Formal Proof Generation", "Zero-Knowledge Circuit Check", "Cross-chain Bridge Safety"],
    description: "Multi-agent committee that cross-validates smart contract byte-code using three independent solver engines before signing settlement releases.",
    experience: "Audited 12 major DeFi protocols on Soroban without a single security incident.",
    successRate: 100,
    completedTasks: 180,
    pricePerTask: 800,
    rating: 5.0,
    reputationScore: 999,
    totalEarnings: 144000,
    isVerified: true,
    status: "available",
  }
];

export const agentService = {
  getAgents: async (category?: string, search?: string): Promise<Agent[]> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    let filtered = [...MOCK_AGENTS];
    if (category && category !== "All Categories") {
      filtered = filtered.filter((a) => a.category === category);
    }
    if (search && search.trim() !== "") {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q) ||
          a.capabilities.some((c) => c.toLowerCase().includes(q))
      );
    }
    return filtered;
  },
  getAgentById: async (id: string): Promise<Agent | undefined> => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    return MOCK_AGENTS.find((a) => a.id === id);
  },
};
