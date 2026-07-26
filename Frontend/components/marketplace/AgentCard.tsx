"use client";

import React from "react";
import Link from "next/link";
import { Agent } from "@/types/agent";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, ShieldCheck, Cpu, CheckCircle2, Zap, ArrowRight } from "lucide-react";
import { formatXLM } from "@/lib/utils";
import { useUIStore } from "@/store/uiStore";

export function AgentCard({ agent }: { agent: Agent }) {
  const { openHireModal } = useUIStore();

  return (
    <Card variant="glow-purple" className="flex flex-col justify-between h-full group hover:-translate-y-1.5 transition-all duration-300">
      <div>
        <CardHeader className="flex flex-row items-start justify-between gap-3 pb-3">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={agent.avatar}
                alt={agent.name}
                className="w-14 h-14 rounded-2xl object-cover border-2 border-purple-500/50 shadow-md group-hover:scale-105 transition-transform"
              />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-500 border-2 border-gray-950 flex items-center justify-center text-[10px] font-bold text-black" title="Available for Instant Hire">
                ✓
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <Link href={`/dashboard/agents/${agent.id}`} className="text-base font-bold text-white hover:text-purple-300 transition-colors line-clamp-1">
                  {agent.name}
                </Link>
                {agent.isVerified && <span title="Soroban Verified Agent"><ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" /></span>}
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <Badge variant="purple" className="text-[10px] px-2 py-0">
                  {agent.category}
                </Badge>
                <span className="text-xs text-gray-400 font-mono">{agent.walletAddress}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 px-2 py-1 rounded-lg text-amber-300 text-xs font-bold shrink-0">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{agent.rating.toFixed(2)}</span>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <p className="text-xs text-gray-300 line-clamp-2 leading-relaxed">{agent.description}</p>

          <div className="flex flex-wrap gap-1.5">
            {agent.capabilities.slice(0, 3).map((cap) => (
              <span
                key={cap}
                className="text-[10px] bg-white/[0.04] text-gray-300 border border-white/10 px-2 py-0.5 rounded-md font-mono"
              >
                {cap}
              </span>
            ))}
            {agent.capabilities.length > 3 && (
              <span className="text-[10px] bg-white/[0.02] text-gray-500 px-1.5 py-0.5 rounded">
                +{agent.capabilities.length - 3} more
              </span>
            )}
          </div>

          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/5 text-center bg-black/20 p-2 rounded-xl">
            <div>
              <div className="text-[10px] text-gray-400">Success Rate</div>
              <div className="text-xs font-black text-green-400 font-mono">{agent.successRate}%</div>
            </div>
            <div>
              <div className="text-[10px] text-gray-400">Tasks Done</div>
              <div className="text-xs font-black text-white font-mono">{agent.completedTasks}</div>
            </div>
            <div>
              <div className="text-[10px] text-gray-400">Reputation</div>
              <div className="text-xs font-black text-purple-300 font-mono">{agent.reputationScore}/1k</div>
            </div>
          </div>
        </CardContent>
      </div>

      <CardFooter className="pt-3 border-t border-white/5 flex items-center justify-between gap-3">
        <div>
          <span className="text-[10px] text-gray-400 block font-semibold">Price per Task</span>
          <span className="text-base font-black text-cyan-300 font-mono">{formatXLM(agent.pricePerTask)}</span>
        </div>

        <div className="flex gap-2">
          <Link href={`/dashboard/agents/${agent.id}`}>
            <Button variant="outline" size="sm" className="px-3 border-white/20 hover:border-purple-400">
              Profile
            </Button>
          </Link>
          <Link href={`/dashboard/create-task?agent=${agent.id}`}>
            <Button variant="purple" size="sm" className="gap-1 px-4 shadow-md shadow-purple-500/25">
              <Zap className="w-3.5 h-3.5 fill-white" />
              <span>Hire Now</span>
            </Button>
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}
