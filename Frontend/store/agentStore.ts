import { create } from "zustand";
import { Agent } from "@/types/agent";
import { MOCK_AGENTS } from "@/services/agent.service";

interface AgentState {
  agents: Agent[];
  selectedCategory: string;
  searchQuery: string;
  maxPrice: number;
  minRating: number;
  setSelectedCategory: (category: string) => void;
  setSearchQuery: (query: string) => void;
  setMaxPrice: (price: number) => void;
  setMinRating: (rating: number) => void;
  hireAgent: (agentId: string) => void;
}

export const useAgentStore = create<AgentState>((set) => ({
  agents: MOCK_AGENTS,
  selectedCategory: "All Categories",
  searchQuery: "",
  maxPrice: 1000,
  minRating: 0,

  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setMaxPrice: (maxPrice) => set({ maxPrice }),
  setMinRating: (minRating) => set({ minRating }),

  hireAgent: (agentId) => {
    set((state) => ({
      agents: state.agents.map((agent) =>
        agent.id === agentId ? { ...agent, status: "busy" } : agent
      ),
    }));
  },
}));
