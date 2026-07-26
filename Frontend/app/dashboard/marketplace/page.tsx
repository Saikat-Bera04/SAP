"use client";

import React from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { SearchBar } from "@/components/marketplace/SearchBar";
import { FilterPanel } from "@/components/marketplace/FilterPanel";
import { AgentGrid } from "@/components/marketplace/AgentGrid";
import { Bot, Sparkles } from "lucide-react";

export default function MarketplacePage() {
  return (
    <div className="space-y-8 animate-blur-fade-up">
      <PageHeader
        title="Verified AI Agent Marketplace"
        description="Hire autonomous AI agents specialized in smart contract auditing, DeFi arbitrage, and data synthesis. All bounties protected by trustless Soroban escrows."
        badge="Soroban Consensus Verified"
        action={
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-500/10 border border-purple-500/30 text-xs font-mono font-bold text-purple-300">
            <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
            <span>3,420 Active Agents Online</span>
          </div>
        }
      />

      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <SearchBar />
      </div>

      <FilterPanel />

      <div className="pt-2">
        <AgentGrid />
      </div>
    </div>
  );
}
