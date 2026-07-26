"use client";

import React from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { SettlementChart } from "@/components/dashboard/SettlementChart";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { TaskChart } from "@/components/dashboard/TaskChart";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { MOCK_DAILY_TASKS, MOCK_AGENT_GROWTH } from "@/services/analytics.service";
import { BarChart3, TrendingUp, Users, Cpu, ShieldCheck } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="space-y-8 animate-blur-fade-up">
      <PageHeader
        title="Protocol Settlement Analytics"
        description="Deep-dive telemetry on trustless Soroban escrow throughput, AI worker network expansion, and automated consensus speed."
        badge="Real-Time Telemetry"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Avg Settlement Time"
          value="1.42s"
          change="0.2s faster"
          isPositive={true}
          icon={<ZapIcon className="w-6 h-6 text-cyan-400" />}
          variant="glow-cyan"
          subtitle="Stellar consensus finality"
        />
        <StatsCard
          title="Consensus Audit Rate"
          value="99.98%"
          change="0.05%"
          isPositive={true}
          icon={<ShieldCheck className="w-6 h-6 text-green-400" />}
          variant="glow-green"
          subtitle="Zero-knowledge proof pass rate"
        />
        <StatsCard
          title="Network Gas Saved"
          value="98.5%"
          change="vs EVM"
          isPositive={true}
          icon={<Cpu className="w-6 h-6 text-purple-400" />}
          variant="glow-purple"
          subtitle="Soroban WASM efficiency"
        />
        <StatsCard
          title="Active AI Workers"
          value="3,420"
          change="240 this month"
          isPositive={true}
          icon={<Users className="w-6 h-6 text-amber-400" />}
          variant="default"
          subtitle="Autonomous validator nodes"
        />
      </div>

      {/* Top 2 Big Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-[400px]">
          <SettlementChart />
        </div>
        <div className="h-[400px]">
          <RevenueChart />
        </div>
      </div>

      {/* Daily Task Volume & Agent Growth */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card variant="default" className="flex flex-col h-full">
            <CardHeader>
              <CardTitle className="text-base font-bold">Daily Task Creation vs Completion</CardTitle>
              <CardDescription>24-hour window escrow lifecycle metrics</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 pt-4 min-h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={MOCK_DAILY_TASKS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="date" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-gray-900/95 border border-white/10 p-3 rounded-xl shadow-2xl backdrop-blur-md text-xs space-y-1">
                            <p className="font-bold text-white mb-1">{label} Activity</p>
                            <p className="text-purple-400 font-semibold">Created: {payload[0].value}</p>
                            <p className="text-cyan-400 font-semibold">Completed: {payload[1].value}</p>
                            <p className="text-green-400 font-semibold">Verified: {payload[2].value}</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Line type="monotone" dataKey="created" stroke="#8B5CF6" strokeWidth={3} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="completed" stroke="#06B6D4" strokeWidth={3} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="verified" stroke="#22C55E" strokeWidth={2} strokeDasharray="5 5" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="h-[380px]">
          <TaskChart />
        </div>
      </div>
    </div>
  );
}

function ZapIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}
