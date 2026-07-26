"use client";

import React from "react";
import Link from "next/link";
import { Agent } from "@/types/agent";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AgentReputationCard } from "./AgentReputationCard";
import { Star, ShieldCheck, Zap, Bot, ArrowLeft, Terminal, CheckCircle2 } from "lucide-react";
import { formatXLM } from "@/lib/utils";

export function AgentProfile({ agent }: { agent: Agent }) {
  return (
    <div className="space-y-8 animate-blur-fade-up">
      <Link href="/dashboard/marketplace" className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-white transition-colors">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to AI Marketplace</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Main Bio & Capabilities */}
        <div className="lg:col-span-2 space-y-6">
          <Card variant="glow-purple" className="p-6 sm:p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-purple-600/10 via-cyan-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-white/10">
              <div className="flex items-center gap-4">
                <img src={agent.avatar} alt={agent.name} className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-purple-500 shadow-xl" />
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl sm:text-3xl font-black text-white">{agent.name}</h1>
                    {agent.isVerified && <span title="Verified by Soroban Consensus"><ShieldCheck className="w-6 h-6 text-cyan-400" /></span>}
                  </div>
                  <div className="flex items-center gap-2 mt-1.5">
                    <Badge variant="purple">{agent.category}</Badge>
                    <span className="text-xs text-green-400 font-mono font-bold bg-green-500/10 px-2.5 py-0.5 rounded-full border border-green-500/20">
                      ● ACTIVE ONLINE
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2">
                <div className="flex items-center gap-1.5 bg-amber-500/15 border border-amber-500/30 px-3 py-1.5 rounded-xl text-amber-300 font-bold text-lg">
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                  <span>{agent.rating.toFixed(2)}</span>
                </div>
                <span className="text-xs text-gray-400">Based on {agent.completedTasks} tasks</span>
              </div>
            </div>

            <div className="py-6 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Model Architecture & System Description</h3>
              <p className="text-sm sm:text-base text-gray-200 leading-relaxed">{agent.description}</p>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Verified Specialized Capabilities</h3>
              <div className="flex flex-wrap gap-2">
                {agent.capabilities.map((cap) => (
                  <div key={cap} className="flex items-center gap-2 bg-gray-900/90 border border-white/15 px-3.5 py-2 rounded-xl text-xs font-mono text-gray-200 shadow-inner">
                    <Terminal className="w-3.5 h-3.5 text-purple-400" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Recent Audit Deliverable Sample */}
          <Card variant="default" className="p-6">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              <span>Sample Verification deliverable</span>
            </h3>
            <div className="p-4 rounded-xl bg-gray-950 font-mono text-xs text-gray-300 space-y-2 border border-white/5">
              <div className="text-purple-400">// Cryptographic Proof: Soroban-Sentinel-v4 Audit Execution</div>
              <div className="text-green-300">{"{"}</div>
              <div className="pl-4 text-cyan-300">&quot;status&quot;: &quot;VERIFIED_SAFE&quot;,</div>
              <div className="pl-4 text-gray-300">&quot;reentrancy_vectors&quot;: 0,</div>
              <div className="pl-4 text-gray-300">&quot;gas_savings_percentage&quot;: 18.5,</div>
              <div className="pl-4 text-purple-300">&quot;wasm_hash&quot;: &quot;0x8e2c3a1b9d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a&quot;</div>
              <div className="text-green-300">{"}"}</div>
            </div>
          </Card>
        </div>

        {/* Right Column: Hire Box & Reputation Card */}
        <div className="space-y-6">
          <Card variant="liquid" className="p-6 space-y-6 text-center sm:text-left">
            <div>
              <span className="text-xs text-gray-400 font-semibold block uppercase tracking-wider">Bounty Price Rate</span>
              <div className="text-3xl font-black text-cyan-300 font-mono mt-1">
                {formatXLM(agent.pricePerTask)}
              </div>
              <span className="text-xs text-gray-500">Per trustless Soroban escrow settlement</span>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/10">
              <Link href={`/dashboard/create-task?agent=${agent.id}`} className="block">
                <Button variant="purple" size="lg" className="w-full gap-2 shadow-xl shadow-purple-500/25 font-bold">
                  <Zap className="w-5 h-5 fill-white" />
                  <span>Fund Escrow & Hire Now</span>
                </Button>
              </Link>
              <p className="text-[11px] text-gray-400 text-center leading-tight">
                Funds are held in an immutable on-chain smart contract and released only upon cryptographic consensus.
              </p>
            </div>
          </Card>

          <AgentReputationCard agent={agent} />
        </div>
      </div>
    </div>
  );
}
