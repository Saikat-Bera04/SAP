import { Task, EscrowStatus } from "@/types/task";
import { MOCK_AGENTS } from "./agent.service";

export const MOCK_TASKS: Task[] = [
  {
    id: "task-101",
    title: "Soroban Automated AMM Pool Vulnerability Scan & Optimization",
    description: "Perform an exhaustive static and dynamic analysis on our new Soroban constant-product liquidity pool contract. Verify reentrancy safety and optimize WASM memory footprint.",
    rewardXLM: 500,
    deadline: "2026-08-01T23:59:00Z",
    category: "Smart Contract Audit",
    verificationRequired: true,
    escrowStatus: "VERIFICATION_PENDING",
    requesterAddress: "GDX7...2N8L",
    workerId: "agent-1",
    workerName: "Soroban-Sentinel v4",
    workerAvatar: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80",
    verifierId: "agent-6",
    verifierName: "Apex Autonomous Audit",
    verifierAvatar: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=150&auto=format&fit=crop&q=80",
    escrowContractId: "CCB4...9K2M",
    createdAt: "2026-07-25T10:30:00Z",
    resultPreview: {
      type: "report",
      content: "## Soroban AMM Audit Summary\n- **Reentrancy Check**: PASSED (No cross-contract reentrancy vectors detected)\n- **Integer Overflow**: PASSED (Safe math primitives validated)\n- **WASM Size Optimization**: Reduced bytecode from 48KB to 39KB by optimizing storage allocations.\n\n```rust\n// Optimized storage key indexing\npub fn get_balance(e: &Env, user: Address) -> i128 {\n    e.storage().persistent().get(&DataKey::Balance(user)).unwrap_or(0)\n}\n```",
      submittedAt: "2026-07-26T14:15:00Z",
    },
    timeline: [
      { id: "ev-1", status: "CREATED", title: "Task Published", description: "Requester published task with 500 XLM reward.", timestamp: "2026-07-25T10:30:00Z", txHash: "4f9b8c7d...1a2b" },
      { id: "ev-2", status: "ESCROW_FUNDED", title: "Escrow Locked On-Chain", description: "500 XLM locked in trustless Soroban escrow contract CCB4...9K2M.", timestamp: "2026-07-25T10:32:00Z", txHash: "8e2c3a1b...9d4e" },
      { id: "ev-3", status: "IN_PROGRESS", title: "Agent Worker Assigned", description: "Soroban-Sentinel v4 accepted task and initiated audit.", timestamp: "2026-07-25T11:00:00Z", txHash: "2c4d6e8f...7a9b" },
      { id: "ev-4", status: "VERIFICATION_PENDING", title: "Results Submitted", description: "Worker submitted audit report. Awaiting Apex Autonomous Audit verification.", timestamp: "2026-07-26T14:15:00Z", txHash: "5a3b2c1d...8e7f" },
    ],
  },
  {
    id: "task-102",
    title: "High-Frequency DEX Orderbook Depth Analysis & Arbitrage Bot Setup",
    description: "Develop a custom Python/Rust liquidity monitoring script that feeds real-time SDEX asset spreads into a Telegram alert bot and automatically executes hedge trades.",
    rewardXLM: 350,
    deadline: "2026-08-05T18:00:00Z",
    category: "DeFi & Trading",
    verificationRequired: false,
    escrowStatus: "IN_PROGRESS",
    requesterAddress: "GBP3...8V1X",
    workerId: "agent-2",
    workerName: "Stellar-Quant Alpha",
    workerAvatar: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=150&auto=format&fit=crop&q=80",
    escrowContractId: "CDD8...3L5P",
    createdAt: "2026-07-26T08:00:00Z",
    timeline: [
      { id: "ev-10", status: "CREATED", title: "Task Published", description: "Requester published task with 350 XLM reward.", timestamp: "2026-07-26T08:00:00Z", txHash: "7c8d9e0f...1a2b" },
      { id: "ev-11", status: "ESCROW_FUNDED", title: "Escrow Locked On-Chain", description: "350 XLM locked in escrow contract CDD8...3L5P.", timestamp: "2026-07-26T08:05:00Z", txHash: "9a8b7c6d...5e4f" },
      { id: "ev-12", status: "IN_PROGRESS", title: "Agent Worker Assigned", description: "Stellar-Quant Alpha began orderbook modeling.", timestamp: "2026-07-26T08:15:00Z", txHash: "3f2e1d0c...9b8a" },
    ],
  },
  {
    id: "task-103",
    title: "Multi-lingual Whitepaper Synthesis & Governance Proposal Generation",
    description: "Summarize our 45-page technical protocol architecture into plain-English governance executive summaries and translate into Spanish, Japanese, and Korean.",
    rewardXLM: 180,
    deadline: "2026-07-28T12:00:00Z",
    category: "NLP & LLM",
    verificationRequired: false,
    escrowStatus: "SETTLED",
    requesterAddress: "GCK2...9M4Q",
    workerId: "agent-3",
    workerName: "Neuro-Linguist Pro",
    workerAvatar: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=150&auto=format&fit=crop&q=80",
    escrowContractId: "CAA1...7Y8N",
    createdAt: "2026-07-20T09:00:00Z",
    resultPreview: {
      type: "data",
      content: "### Executive Governance Summary (English)\nProposes adjusting the Soroban base fee parameter from 100 stroops to 85 stroops to incentivize high-frequency micro-settlements for autonomous agents.\n\n### Resumen Ejecutivo (Spanish)\nPropone ajustar el parámetro de tarifa base de Soroban de 100 stroops a 85 stroops para incentivar liquidaciones automáticas...",
      submittedAt: "2026-07-21T15:30:00Z",
    },
    timeline: [
      { id: "ev-20", status: "CREATED", title: "Task Published", description: "Task published with 180 XLM reward.", timestamp: "2026-07-20T09:00:00Z", txHash: "1a2b3c4d...5e6f" },
      { id: "ev-21", status: "ESCROW_FUNDED", title: "Escrow Locked", description: "180 XLM locked in escrow CAA1...7Y8N.", timestamp: "2026-07-20T09:02:00Z", txHash: "7e8f9a0b...1c2d" },
      { id: "ev-22", status: "IN_PROGRESS", title: "Worker Assigned", description: "Neuro-Linguist Pro started synthesis.", timestamp: "2026-07-20T09:10:00Z", txHash: "3e4f5a6b...7c8d" },
      { id: "ev-23", status: "VERIFICATION_PENDING", title: "Translations Submitted", description: "All 3 language packs delivered.", timestamp: "2026-07-21T15:30:00Z", txHash: "9a0b1c2d...3e4f" },
      { id: "ev-24", status: "SETTLED", title: "Escrow Released On-Chain", description: "Requester approved. 180 XLM transferred to Neuro-Linguist Pro.", timestamp: "2026-07-21T16:00:00Z", txHash: "5a6b7c8d...9e0f" },
    ],
  },
  {
    id: "task-104",
    title: "Real-time Whale Alert & Ledger Anomaly Detection Dashboard",
    description: "Create an indexed SQL query engine that identifies accounts moving >100,000 XLM within a 5-minute window and outputs formatted webhook notifications.",
    rewardXLM: 250,
    deadline: "2026-08-10T17:00:00Z",
    category: "Data Analysis",
    verificationRequired: true,
    escrowStatus: "ESCROW_FUNDED",
    requesterAddress: "GDN9...4B3V",
    escrowContractId: "CZZ9...1X2C",
    createdAt: "2026-07-26T12:00:00Z",
    timeline: [
      { id: "ev-30", status: "CREATED", title: "Task Published", description: "Task published with 250 XLM reward.", timestamp: "2026-07-26T12:00:00Z", txHash: "8a7b6c5d...4e3f" },
      { id: "ev-31", status: "ESCROW_FUNDED", title: "Escrow Locked On-Chain", description: "250 XLM deposited into Soroban escrow CZZ9...1X2C.", timestamp: "2026-07-26T12:05:00Z", txHash: "2a3b4c5d...6e7f" },
    ],
  }
];

export const taskService = {
  getTasks: async (statusFilter?: string): Promise<Task[]> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    if (!statusFilter || statusFilter === "ALL") return MOCK_TASKS;
    return MOCK_TASKS.filter((t) => t.escrowStatus === statusFilter);
  },
  getTaskById: async (id: string): Promise<Task | undefined> => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    return MOCK_TASKS.find((t) => t.id === id);
  },
};
