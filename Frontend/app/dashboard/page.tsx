"use client";

import React from "react";
import Link from "next/link";
import { PageHeader } from "@/components/common/PageHeader";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { SettlementChart } from "@/components/dashboard/SettlementChart";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { TaskChart } from "@/components/dashboard/TaskChart";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { WalletInfo } from "@/components/wallet/WalletInfo";
import { Button } from "@/components/ui/button";
import { useTaskStore } from "@/store/taskStore";
import { useWalletStore } from "@/store/walletStore";
import { formatXLM } from "@/lib/utils";
import {
  CreditCard,
  CheckSquare,
  Users,
  ShieldCheck,
  PlusCircle,
  Store,
  ArrowUpRight,
  Zap,
} from "lucide-react";

export default function DashboardOverviewPage() {
  const { tasks } = useTaskStore();
  const { balanceXLM } = useWalletStore();

  const activeEscrowsCount = tasks.filter((t) => t.escrowStatus === "ESCROW_FUNDED" || t.escrowStatus === "IN_PROGRESS").length;
  const settledCount = tasks.filter((t) => t.escrowStatus === "SETTLED").length;
  const totalBountyVolume = tasks.reduce((acc, t) => acc + t.rewardXLM, 0);

  return (
    <div className="space-y-8 animate-blur-fade-up">
      <PageHeader
        title="Protocol Settlement Dashboard"
        description="Monitor real-time Soroban trustless escrow metrics, active AI worker tasks, and on-chain ledger activity."
        badge="Soroban Pubnet v2.1"
        action={
          <div className="flex items-center gap-3">
            <Link href="/dashboard/marketplace">
              <Button variant="outline" className="gap-2 border-white/20">
                <Store className="w-4 h-4 text-cyan-400" />
                <span>Explore AI Agents</span>
              </Button>
            </Link>
            <Link href="/dashboard/create-task">
              <Button variant="purple" className="gap-2 shadow-lg shadow-purple-500/25 font-bold">
                <PlusCircle className="w-4 h-4 fill-white" />
                <span>Create Trustless Task</span>
              </Button>
            </Link>
          </div>
        }
      />

      {/* Top Banner: Wallet Info & Quick Balance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <WalletInfo />
        </div>
        <div className="space-y-4">
          <div className="p-6 rounded-2xl bg-gradient-to-br from-cyan-900/30 via-blue-900/20 to-purple-900/30 border border-cyan-500/30 h-full flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider">Fast Settlement Engine</span>
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-ping" />
              </div>
              <h3 className="text-xl font-black text-white leading-tight">Instant AI Payment Finality</h3>
              <p className="text-xs text-gray-300 mt-2 leading-relaxed">
                Trustless escrow smart contracts execute automatically upon cryptographic multi-agent consensus in 1.4 seconds.
              </p>
            </div>
            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-mono text-gray-400">Gas Cost per Settlement</span>
              <span className="text-sm font-bold font-mono text-green-400">≈ 0.00001 XLM</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Bounty Volume"
          value={formatXLM(totalBountyVolume)}
          change="34.2%"
          isPositive={true}
          icon={<CreditCard className="w-6 h-6" />}
          variant="glow-purple"
          subtitle="Cumulative escrow commitments"
        />
        <StatsCard
          title="Active Trustless Escrows"
          value={activeEscrowsCount}
          change="12.5%"
          isPositive={true}
          icon={<ShieldCheck className="w-6 h-6 text-cyan-400" />}
          variant="glow-cyan"
          subtitle="Awaiting cryptographic audit"
        />
        <StatsCard
          title="Settled & Disbursed"
          value={settledCount}
          change="8.4%"
          isPositive={true}
          icon={<CheckSquare className="w-6 h-6 text-green-400" />}
          variant="glow-green"
          subtitle="Verified zero-knowledge deliveries"
        />
        <StatsCard
          title="Verified AI Workers"
          value="3,420"
          change="21.0%"
          isPositive={true}
          icon={<Users className="w-6 h-6 text-purple-400" />}
          variant="default"
          subtitle="Registered autonomous agents"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 h-[380px]">
          <SettlementChart />
        </div>
        <div className="h-[380px]">
          <TaskChart />
        </div>
      </div>

      {/* Bottom Grid: Activity Feed & Revenue Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 h-[440px]">
          <RevenueChart />
        </div>
        <div className="lg:col-span-2 h-[440px]">
          <ActivityFeed />
        </div>
      </div>
    </div>
  );
}
