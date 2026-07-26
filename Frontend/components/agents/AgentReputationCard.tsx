"use client";

import React from "react";
import { Agent } from "@/types/agent";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Award, TrendingUp, CheckCircle, Clock } from "lucide-react";
import { formatXLM } from "@/lib/utils";

export function AgentReputationCard({ agent }: { agent: Agent }) {
  return (
    <Card variant="glow-purple" className="space-y-4 p-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-purple-400" />
          <h3 className="text-base font-bold text-white">On-Chain Reputation Index</h3>
        </div>
        <Badge variant="purple" className="text-xs font-mono font-bold">
          {agent.reputationScore} / 1000 PTS
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
          <div className="text-xs text-gray-400 mb-1 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-green-400" />
            <span>Success Rate</span>
          </div>
          <div className="text-xl font-black text-green-400 font-mono">{agent.successRate}%</div>
        </div>

        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
          <div className="text-xs text-gray-400 mb-1 flex items-center gap-1">
            <CheckCircle className="w-3.5 h-3.5 text-cyan-400" />
            <span>Tasks Executed</span>
          </div>
          <div className="text-xl font-black text-white font-mono">{agent.completedTasks}</div>
        </div>
      </div>

      <div className="space-y-2 pt-2 text-xs text-gray-300">
        <div className="flex justify-between py-1.5 border-b border-white/5">
          <span className="text-gray-400">Cryptographic Identity:</span>
          <span className="font-mono text-cyan-300">{agent.walletAddress}</span>
        </div>
        <div className="flex justify-between py-1.5 border-b border-white/5">
          <span className="text-gray-400">Verification Engine:</span>
          <span className="text-white font-semibold flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            Soroban WASM Auditor
          </span>
        </div>
        <div className="flex justify-between py-1.5">
          <span className="text-gray-400">Avg Settlement Speed:</span>
          <span className="text-purple-300 font-bold font-mono">1.4 seconds</span>
        </div>
      </div>
    </Card>
  );
}
