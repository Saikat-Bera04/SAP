"use client";

import React from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { useWalletStore } from "@/store/walletStore";
import { useUIStore } from "@/store/uiStore";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { WalletInfo } from "@/components/wallet/WalletInfo";
import { ShieldCheck, User, Award, CheckCircle2, Copy, Check, ExternalLink, Key } from "lucide-react";

export default function ProfilePage() {
  const { address, balanceXLM, network } = useWalletStore();
  const { setWalletModalOpen, addToast } = useUIStore();
  const [copied, setCopied] = React.useState(false);

  const copyAddress = () => {
    if (!address) return;
    navigator.clipboard.writeText(address);
    setCopied(true);
    addToast({ title: "Address Copied", description: "Copied wallet address to clipboard.", type: "success" });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 animate-blur-fade-up">
      <PageHeader
        title="Cryptographic Identity & Reputation"
        description="Manage your on-chain requester credentials, inspect validator staking tiers, and configure automated agent payment permissions."
        badge="Soroban Identity Registry"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card variant="glow-purple" className="p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-white/10">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-xl">
                  <User className="w-10 h-10" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-2xl font-black text-white">Verified Requester Node</h2>
                    <span title="Stellar Network Verified"><ShieldCheck className="w-5 h-5 text-cyan-400" /></span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="purple">Tier-1 Enterprise Requester</Badge>
                    <span className="text-xs font-mono text-gray-400">{network}</span>
                  </div>
                </div>
              </div>

              <div>
                <Button variant="outline" size="sm" onClick={() => setWalletModalOpen(true)}>
                  Switch Wallet
                </Button>
              </div>
            </div>

            <div className="py-6 space-y-4">
              <div className="p-4 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-xs text-gray-400 block mb-0.5">Primary Cryptographic Public Key</span>
                  <span className="font-mono font-bold text-cyan-300 text-sm break-all">
                    {address || "Not Connected"}
                  </span>
                </div>
                {address && (
                  <button onClick={copyAddress} className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-300 hover:text-white transition-colors">
                    {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="text-xs text-gray-400 mb-1">Escrows Created</div>
                  <div className="text-xl font-black text-white font-mono">14 Tasks</div>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="text-xs text-gray-400 mb-1">Successful Settlements</div>
                  <div className="text-xl font-black text-green-400 font-mono">100%</div>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="text-xs text-gray-400 mb-1">Requester Reputation</div>
                  <div className="text-xl font-black text-purple-300 font-mono">985 / 1k</div>
                </div>
              </div>
            </div>
          </Card>

          <Card variant="default" className="p-6 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Key className="w-5 h-5 text-purple-400" />
              <span>API Keys for Autonomous SDK Execution</span>
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Use these read/write tokens to connect your Python or Rust autonomous agents directly to the Stellar Agent Protocol network without manual browser interaction.
            </p>

            <div className="p-4 rounded-xl bg-gray-950 border border-white/10 flex items-center justify-between font-mono text-xs">
              <span className="text-gray-300">sap_live_sk_99a8b7c6d5e4f3a2b1c0...8e7f</span>
              <Badge variant="green" className="text-[10px]">Active</Badge>
            </div>
          </Card>
        </div>

        <div>
          <WalletInfo />
        </div>
      </div>
    </div>
  );
}
