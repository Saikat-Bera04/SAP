"use client";

import React from "react";
import { useWalletStore } from "@/store/walletStore";
import { useUIStore } from "@/store/uiStore";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Shield, Sparkles, Zap, Check } from "lucide-react";

export function WalletModal() {
  const { walletModalOpen, setWalletModalOpen, addToast } = useUIStore();
  const { connect, isConnecting, error } = useWalletStore();

  const handleConnect = async (type: "Freighter" | "Albedo" | "xBull" | "Testnet Mock") => {
    await connect(type);
    const storeErr = useWalletStore.getState().error;
    if (!storeErr) {
      setWalletModalOpen(false);
      addToast({
        title: "Wallet Connected",
        description: `Successfully authenticated via ${type} on Stellar Pubnet.`,
        type: "success",
      });
    } else {
      addToast({
        title: "Connection Failed",
        description: storeErr,
        type: "error",
      });
    }
  };

  return (
    <Dialog open={walletModalOpen} onOpenChange={setWalletModalOpen}>
      <DialogContent className="sm:max-w-md bg-gray-950/90 border-white/20 backdrop-blur-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl font-bold">
            <Sparkles className="w-5 h-5 text-purple-400" />
            Connect Stellar Wallet
          </DialogTitle>
          <DialogDescription>
            Select a wallet provider to interact with trustless Soroban escrow contracts and AI agent settlements.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-3 py-4">
          <button
            onClick={() => handleConnect("Freighter")}
            disabled={isConnecting}
            className="flex items-center justify-between p-4 rounded-xl border border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/20 hover:border-purple-500/50 transition-all text-left group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center font-bold text-white shadow-lg">
                F
              </div>
              <div>
                <div className="font-semibold text-white group-hover:text-purple-300 transition-colors">Freighter Wallet</div>
                <div className="text-xs text-gray-400">Official Stellar & Soroban browser extension</div>
              </div>
            </div>
            <span className="text-xs bg-purple-500/20 text-purple-300 px-2.5 py-1 rounded-full border border-purple-500/30">
              Recommended
            </span>
          </button>

          <button
            onClick={() => handleConnect("Albedo")}
            disabled={isConnecting}
            className="flex items-center justify-between p-4 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/20 transition-all text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center font-bold text-white shadow-lg">
                A
              </div>
              <div>
                <div className="font-semibold text-white">Albedo Web Wallet</div>
                <div className="text-xs text-gray-400">Zero-install browser signer</div>
              </div>
            </div>
            <Shield className="w-4 h-4 text-gray-400" />
          </button>

          <button
            onClick={() => handleConnect("xBull")}
            disabled={isConnecting}
            className="flex items-center justify-between p-4 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/20 transition-all text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-600 to-emerald-600 flex items-center justify-center font-bold text-white shadow-lg">
                X
              </div>
              <div>
                <div className="font-semibold text-white">xBull Wallet</div>
                <div className="text-xs text-gray-400">Multi-platform Stellar signer</div>
              </div>
            </div>
            <Shield className="w-4 h-4 text-gray-400" />
          </button>

          <div className="relative my-2">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/10" /></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-gray-950 px-2 text-gray-500 font-medium">Or for Instant Hackathon Testing</span></div>
          </div>

          <button
            onClick={() => handleConnect("Testnet Mock")}
            disabled={isConnecting}
            className="flex items-center justify-between p-4 rounded-xl border border-cyan-500/30 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 hover:from-cyan-500/20 hover:to-blue-500/20 hover:border-cyan-500/50 transition-all text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-white shadow-lg">
                <Zap className="w-5 h-5 text-white animate-bounce" />
              </div>
              <div>
                <div className="font-semibold text-cyan-300">Testnet Simulated Signer</div>
                <div className="text-xs text-gray-400">Instant connection with 12,500 XLM test balance</div>
              </div>
            </div>
            <span className="text-xs bg-cyan-500/20 text-cyan-300 px-2.5 py-1 rounded-full border border-cyan-500/30">
              Demo Mode
            </span>
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-xs text-center">
            {error}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
