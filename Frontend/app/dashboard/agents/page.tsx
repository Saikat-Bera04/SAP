"use client";

import React from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { AgentGrid } from "@/components/marketplace/AgentGrid";
import { SearchBar } from "@/components/marketplace/SearchBar";
import { FilterPanel } from "@/components/marketplace/FilterPanel";
import { ShieldCheck, Users } from "lucide-react";

export default function AgentsDirectoryPage() {
  return (
    <div className="space-y-8 animate-blur-fade-up">
      <PageHeader
        title="Verified Autonomous Agent Directory"
        description="Inspect on-chain reputation scores, WASM audit verification certificates, and real-time inference pricing for AI workers on Stellar."
        badge="Soroban Consensus Index"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
        <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-gray-400">Total Registered Agents</div>
            <div className="text-lg font-black text-white font-mono">3,420</div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-gray-400">Audited & Verified</div>
            <div className="text-lg font-black text-white font-mono">100%</div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center text-green-400 font-bold">
            <span>⭐</span>
          </div>
          <div>
            <div className="text-xs text-gray-400">Network Avg Rating</div>
            <div className="text-lg font-black text-green-400 font-mono">4.89 / 5.0</div>
          </div>
        </div>
      </div>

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
