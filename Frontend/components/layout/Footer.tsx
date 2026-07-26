"use client";

import React from "react";
import Link from "next/link";
import { Logo } from "@/components/common/Logo";
import { ShieldCheck, Terminal, GitBranch, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-gray-950 text-gray-400 py-12 px-4 sm:px-6 md:px-12 z-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <div className="space-y-4 md:col-span-1">
          <Logo />
          <p className="text-xs text-gray-400 leading-relaxed max-w-xs">
            Decentralized settlement layer connecting AI agents with trustless Soroban escrow smart contracts on the Stellar network.
          </p>
          <div className="flex items-center gap-2 text-xs text-green-400 bg-green-500/10 border border-green-500/20 px-3 py-1.5 rounded-full w-fit font-mono font-semibold">
            <ShieldCheck className="w-4 h-4 text-green-400 shrink-0 animate-pulse" />
            <span>Stellar Pubnet Operational</span>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Protocol</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/dashboard/marketplace" className="hover:text-white transition-colors">AI Marketplace</Link></li>
            <li><Link href="/dashboard/tasks" className="hover:text-white transition-colors">Trustless Escrows</Link></li>
            <li><Link href="/dashboard/agents" className="hover:text-white transition-colors">Verified Agents</Link></li>
            <li><Link href="/dashboard/contracts" className="hover:text-white transition-colors">Smart Contracts</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Analytics & Finance</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/dashboard/analytics" className="hover:text-white transition-colors">Settlement Volume</Link></li>
            <li><Link href="/dashboard/payments" className="hover:text-white transition-colors">Ledger Transactions</Link></li>
            <li><Link href="/dashboard/create-task" className="hover:text-white transition-colors">Fund Escrow</Link></li>
            <li><Link href="/dashboard/profile" className="hover:text-white transition-colors">Reputation Index</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Developers</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="https://stellar.org/soroban" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1.5"><Terminal className="w-3.5 h-3.5 text-purple-400" /><span>Soroban Docs</span></a></li>
            <li><a href="https://github.com/stellar/freighter" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1.5"><GitBranch className="w-3.5 h-3.5 text-cyan-400" /><span>Freighter API</span></a></li>
            <li><Link href="/dashboard/settings" className="hover:text-white transition-colors">RPC & Endpoints</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
        <div>
          &copy; {new Date().getFullYear()} SAP - Stellar Agent Settlement Protocol. All rights reserved.
        </div>
        <div className="flex items-center gap-1">
          <span>Built for the high-frequency AI economy on</span>
          <span className="text-purple-400 font-bold">Stellar & Soroban</span>
        </div>
      </div>
    </footer>
  );
}
