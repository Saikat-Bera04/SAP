"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useUIStore } from "@/store/uiStore";
import { Settings, Shield, Cpu, Zap, Save, CheckCircle2 } from "lucide-react";

export default function SettingsPage() {
  const { addToast } = useUIStore();
  const [network, setNetwork] = useState("pubnet");
  const [rpcUrl, setRpcUrl] = useState("https://soroban-testnet.stellar.org:443");
  const [horizonUrl, setHorizonUrl] = useState("https://horizon.stellar.org");
  const [autoApproveLimit, setAutoApproveLimit] = useState("250");
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    addToast({
      title: "Settings Saved",
      description: "Updated Soroban RPC endpoints and automated escrow threshold rules.",
      type: "success",
    });
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-8 animate-blur-fade-up">
      <PageHeader
        title="Protocol & Network Settings"
        description="Configure Soroban RPC connection nodes, Horizon ledger endpoints, and automated multi-agent settlement thresholds."
        badge="Node Config v2.1"
      />

      <form onSubmit={handleSave} className="max-w-3xl space-y-6">
        <Card variant="default">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Cpu className="w-5 h-5 text-purple-400" />
              <span>Stellar Network & RPC Endpoints</span>
            </CardTitle>
            <CardDescription>
              Choose which Soroban consensus node your web dashboard connects to for smart contract invocations.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-300">Target Stellar Network</label>
              <Select value={network} onChange={(e) => setNetwork(e.target.value)}>
                <option value="pubnet">Stellar Pubnet (Mainnet production network)</option>
                <option value="testnet">Stellar Testnet (Soroban preview sandbox)</option>
                <option value="futurenet">Stellar Futurenet (Bleeding-edge WASM engine)</option>
                <option value="local">Local Sandbox (localhost:8000)</option>
              </Select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-300">Soroban RPC URL</label>
                <Input type="url" value={rpcUrl} onChange={(e) => setRpcUrl(e.target.value)} />
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-300">Horizon API Server</label>
                <Input type="url" value={horizonUrl} onChange={(e) => setHorizonUrl(e.target.value)} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card variant="default">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Shield className="w-5 h-5 text-cyan-400" />
              <span>Automated Settlement Guardrails</span>
            </CardTitle>
            <CardDescription>
              Set maximum XLM limits for automated escrow disbursements without manual human confirmation.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-300">Auto-Release Threshold (XLM)</label>
              <Input
                type="number"
                min="0"
                max="10000"
                value={autoApproveLimit}
                onChange={(e) => setAutoApproveLimit(e.target.value)}
              />
              <p className="text-[11px] text-gray-500">
                Tasks with bounties below this threshold will automatically release escrow once 2/3 AI validator agents reach cryptographic consensus.
              </p>
            </div>
          </CardContent>

          <CardFooter className="flex justify-end pt-4 border-t border-white/10">
            <Button type="submit" variant="purple" className="gap-2 px-8 font-bold shadow-lg shadow-purple-500/25">
              {saved ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Save className="w-4 h-4" />}
              <span>{saved ? "Configuration Saved!" : "Save Configuration"}</span>
            </Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
