"use client";

import React, { useState } from "react";
import { useWalletStore } from "@/store/walletStore";
import { useUIStore } from "@/store/uiStore";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowDownLeft, ArrowUpRight, Zap } from "lucide-react";
import { formatXLM } from "@/lib/utils";

export function DepositWithdrawModal({
  open,
  onOpenChange,
  mode = "deposit",
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode?: "deposit" | "withdraw";
}) {
  const { balanceXLM, depositXLM, withdrawXLM } = useWalletStore();
  const { addToast } = useUIStore();
  const [amount, setAmount] = useState<string>("500");
  const [loading, setLoading] = useState(false);

  const handleAction = async (e: React.FormEvent) => {
    e.preventDefault();
    const val = Number(amount);
    if (isNaN(val) || val <= 0) return;

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (mode === "deposit") {
      depositXLM(val);
      addToast({
        title: "Testnet Faucet Claimed",
        description: `Successfully credited ${formatXLM(val)} to your wallet.`,
        type: "success",
      });
    } else {
      if (balanceXLM < val) {
        addToast({ title: "Insufficient Balance", description: "Cannot withdraw more than available spendable XLM.", type: "error" });
        setLoading(false);
        return;
      }
      withdrawXLM(val);
      addToast({
        title: "Withdrawal Completed",
        description: `Transferred ${formatXLM(val)} to external Stellar address.`,
        type: "success",
      });
    }

    setLoading(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-gray-950/95 border-white/20">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl font-bold">
            {mode === "deposit" ? (
              <>
                <ArrowDownLeft className="w-5 h-5 text-purple-400" />
                <span>Claim Simulated Testnet XLM</span>
              </>
            ) : (
              <>
                <ArrowUpRight className="w-5 h-5 text-cyan-400" />
                <span>Withdraw XLM from Protocol</span>
              </>
            )}
          </DialogTitle>
          <DialogDescription>
            {mode === "deposit"
              ? "Instantly add testnet XLM to your wallet to test trustless Soroban escrow contracts and AI agent hiring."
              : "Withdraw spendable XLM balance to any external Stellar pubnet or testnet address."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleAction} className="space-y-4 py-4">
          <div className="p-3 rounded-xl bg-black/40 border border-white/10 flex justify-between items-center text-xs">
            <span className="text-gray-400">Current Available Balance:</span>
            <span className="font-mono font-bold text-cyan-300">{formatXLM(balanceXLM)}</span>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider">Amount (XLM)</label>
            <Input
              type="number"
              required
              min="1"
              max="100000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="font-mono font-bold text-lg h-12"
            />
          </div>

          <div className="flex gap-2 pt-2">
            {[100, 500, 1000, 5000].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setAmount(preset.toString())}
                className="flex-1 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-gray-300 transition-colors"
              >
                +{preset}
              </button>
            ))}
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" variant={mode === "deposit" ? "purple" : "cyan"} isLoading={loading} className="gap-1.5 px-6">
              <Zap className="w-4 h-4" />
              <span>{mode === "deposit" ? "Claim Testnet XLM" : "Confirm Withdrawal"}</span>
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
