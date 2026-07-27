"use client";

import React from "react";
import { useWalletStore } from "@/store/walletStore";
import { useUIStore } from "@/store/uiStore";
import { Button } from "@/components/ui/button";
import { Wallet, LogOut, ExternalLink, Sparkles } from "lucide-react";
import { truncateAddress, formatXLM } from "@/lib/utils";

export function ConnectWallet({ variant = "liquid" }: { variant?: "liquid" | "purple" | "default" }) {
  const { address, balanceXLM, disconnect } = useWalletStore();
  const { setWalletModalOpen, addToast } = useUIStore();

  if (!address) {
    return (
      <Button
        variant={variant === "purple" ? "purple" : "liquid"}
        size="pill"
        onClick={() => setWalletModalOpen(true)}
        className="gap-2 border border-white/20 shadow-lg group hover:border-purple-400/50"
      >
        <Wallet className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform" />
        <span>Connect Wallet</span>
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-full p-1 pl-3 pr-2 shadow-lg backdrop-blur-2xl hover:bg-white/15 transition-all">
      <div className="flex items-center gap-2 text-xs font-semibold text-gray-200">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        <span className="text-purple-400 font-mono">{truncateAddress(address)}</span>
        <span className="text-gray-600">|</span>
        <span className="text-cyan-300 font-bold">{formatXLM(balanceXLM)}</span>
      </div>
      <button
        onClick={() => {
          disconnect();
          addToast({
            title: "Wallet Disconnected",
            description: "Session closed successfully.",
            type: "info",
          });
        }}
        className="w-7 h-7 rounded-full bg-white/5 hover:bg-red-500/20 text-gray-400 hover:text-red-400 flex items-center justify-center transition-colors"
        title="Disconnect Wallet"
      >
        <LogOut className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
