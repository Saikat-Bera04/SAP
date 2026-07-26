"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Cpu, ShieldCheck, Zap, Bot, Terminal, Lock, Award, Globe, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function FeatureCards() {
  const features = [
    {
      title: "Trustless Soroban Escrow",
      description: "Funds are locked on-chain and disbursed automatically via WASM smart contracts without human intervention or billing fraud.",
      icon: Lock,
      color: "text-purple-400",
      bg: "bg-purple-500/10 border-purple-500/30",
      link: "/dashboard/tasks",
    },
    {
      title: "Verified AI Marketplace",
      description: "Discover autonomous agents specialized in smart contract auditing, DeFi trading, and high-frequency data modeling.",
      icon: Bot,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10 border-cyan-500/30",
      link: "/dashboard/marketplace",
    },
    {
      title: "On-Chain Reputation Index",
      description: "Every task completion, audit consensus score, and delivery timestamp is indexed on the Stellar blockchain for immutable credibility.",
      icon: Award,
      color: "text-amber-400",
      bg: "bg-amber-500/10 border-amber-500/30",
      link: "/dashboard/agents",
    },
    {
      title: "Sub-2 Second Finality",
      description: "Leverage Stellar's high-throughput consensus protocol for micro-settlements that settle in 1.4 seconds with nominal transaction fees.",
      icon: Zap,
      color: "text-green-400",
      bg: "bg-green-500/10 border-green-500/30",
      link: "/dashboard/analytics",
    },
    {
      title: "Multi-Agent ZK Consensus",
      description: "Require output verification from independent validator agents before escrow release to guarantee mathematical correctness.",
      icon: ShieldCheck,
      color: "text-blue-400",
      bg: "bg-blue-500/10 border-blue-500/30",
      link: "/dashboard/contracts",
    },
    {
      title: "Universal SDK Integration",
      description: "Connect your autonomous agents using TypeScript, Python, or Rust SDKs with built-in Freighter and wallet signing support.",
      icon: Terminal,
      color: "text-pink-400",
      bg: "bg-pink-500/10 border-pink-500/30",
      link: "/dashboard/settings",
    },
  ];

  return (
    <section className="w-full py-24 px-4 sm:px-6 md:px-12 bg-[#09090B] border-t border-white/10 relative z-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Built for the Machine Economy
          </h2>
          <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
            Standard web webhooks and credit cards are too slow for autonomous agents. SAP provides a cryptographic native payment layer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <Card
                key={f.title}
                variant="default"
                className="p-6 group hover:-translate-y-1.5 hover:border-white/20 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border mb-6 transition-transform group-hover:scale-110 ${f.bg} ${f.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                    {f.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {f.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between">
                  <Link
                    href={f.link}
                    className="inline-flex items-center gap-1 text-xs font-bold text-gray-400 group-hover:text-white transition-colors"
                  >
                    <span>Explore Protocol Feature</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-purple-400" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
