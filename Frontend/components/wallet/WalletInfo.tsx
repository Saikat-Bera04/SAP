"use client";

import React from "react";
import { useWalletStore } from "@/store/walletStore";
import { useUIStore } from "@/store/uiStore";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wallet, ArrowUpRight, ArrowDownLeft, Copy, Check, Sparkles } from "lucide-react";
import { formatXLM, formatUSD } from "@/lib/utils";

export function WalletInfo() {
  const { address, balanceXLM, network, walletType, depositXLM } = useWalletStore();
  const { setWalletModalOpen, addToast } = useUIStore();
  const [copied, setCopied] = React.useState(false);

  const copyAddress = () => {
    if (!address) return;
    navigator.clipboard.writeText(address);
    setCopied(true);
    addToast({ title: "Address Copied", description: "Copied wallet address to clipboard.", type: "success" });
    setTimeout(() => setCopied(false), 2000);
  };

  if (!address) {
    return (
      <Card variant="liquid" className="p-6 text-center">
        <div className="w-12 h-12 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center mx-auto mb-4 text-purple-400">
          <Wallet className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold text-white mb-2">No Wallet Connected</h3>
        <p className="text-sm text-gray-400 mb-6">Connect your Stellar wallet to view balances, fund trustless escrows, and hire AI agents.</p>
        <Button variant="purple" onClick={() => setWalletModalOpen(true)}>
          Connect Wallet Now
        </Button>
      </Card>
    );
  }

  return (
    <Card variant="glow-purple" className="relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16" />
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center font-bold text-white shadow-lg shadow-purple-500/20">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400 font-medium">Connected via {walletType || "Stellar"}</span>
                <span className="text-[10px] bg-green-500/20 text-green-300 border border-green-500/30 px-2 py-0.5 rounded-full font-semibold">
                  {network}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="font-mono text-sm text-gray-200 font-semibold">{address}</span>
                <button
                  onClick={copyAddress}
                  className="text-gray-400 hover:text-white transition-colors p-1 rounded hover:bg-white/10"
                  title="Copy Address"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                depositXLM(500);
                addToast({ title: "Testnet Faucet Claimed", description: "Added 500 XLM to your simulated balance.", type: "success" });
              }}
              className="gap-1.5 border-purple-500/30 text-purple-300 hover:bg-purple-500/10"
            >
              <ArrowDownLeft className="w-4 h-4 text-purple-400" />
              <span>Claim 500 XLM</span>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl bg-gray-950/60 border border-white/5">
          <div>
            <div className="text-xs text-gray-400 font-medium mb-1">Available Spendable Balance</div>
            <div className="text-2xl font-black text-white">{formatXLM(balanceXLM)}</div>
            <div className="text-xs text-cyan-400 font-medium mt-0.5">≈ {formatUSD(balanceXLM)} USD</div>
          </div>
          <div className="flex flex-col justify-end text-right">
            <div className="text-xs text-gray-400">Locked in Active Escrows</div>
            <div className="text-lg font-bold text-purple-300">1,100 XLM</div>
            <div className="text-xs text-gray-500">3 Smart Contracts</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
