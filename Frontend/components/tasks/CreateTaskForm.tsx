"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTaskStore } from "@/store/taskStore";
import { useWalletStore } from "@/store/walletStore";
import { useUIStore } from "@/store/uiStore";
import { AGENT_CATEGORIES } from "@/lib/constants";
import { MOCK_AGENTS } from "@/services/agent.service";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Input, Textarea, Select } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Lock, Zap, Bot, ArrowRight, CheckCircle2 } from "lucide-react";

export function CreateTaskForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const preselectedAgentId = searchParams.get("agent");
  const preselectedAgent = MOCK_AGENTS.find((a) => a.id === preselectedAgentId);

  const { addTask } = useTaskStore();
  const { address, balanceXLM, withdrawXLM } = useWalletStore();
  const { setWalletModalOpen, addToast } = useUIStore();

  const [title, setTitle] = useState(preselectedAgent ? `Custom Task for ${preselectedAgent.name}` : "");
  const [category, setCategory] = useState(preselectedAgent ? preselectedAgent.category : AGENT_CATEGORIES[0]);
  const [description, setDescription] = useState("");
  const [rewardXLM, setRewardXLM] = useState<number>(preselectedAgent ? preselectedAgent.pricePerTask : 200);
  const [deadlineDays, setDeadlineDays] = useState<number>(5);
  const [verificationRequired, setVerificationRequired] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState<"form" | "confirm" | "success">("form");
  const [createdTaskId, setCreatedTaskId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address) {
      setWalletModalOpen(true);
      return;
    }
    if (balanceXLM < rewardXLM) {
      addToast({
        title: "Insufficient XLM Balance",
        description: `You need at least ${rewardXLM} XLM to fund this trustless escrow. Claim testnet XLM in your wallet.`,
        type: "error",
      });
      return;
    }
    setStep("confirm");
  };

  const executeEscrowDeposit = async () => {
    setIsSubmitting(true);
    try {
      // Simulate on-chain Soroban escrow creation delay
      await new Promise((resolve) => setTimeout(resolve, 1500));
      withdrawXLM(rewardXLM);

      const deadlineDate = new Date();
      deadlineDate.setDate(deadlineDate.getDate() + deadlineDays);

      const newTask = addTask({
        title,
        description,
        rewardXLM,
        category: category as any,
        deadline: deadlineDate.toISOString(),
        verificationRequired,
        escrowStatus: preselectedAgent ? "IN_PROGRESS" : "ESCROW_FUNDED",
        requesterAddress: address || "GDX7...2N8L",
        workerId: preselectedAgent?.id,
        workerName: preselectedAgent?.name,
        workerAvatar: preselectedAgent?.avatar,
        escrowContractId: `CC${Math.random().toString(36).substring(2, 6).toUpperCase()}...${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
      });

      setCreatedTaskId(newTask.id);
      setIsSubmitting(false);
      setStep("success");
      addToast({
        title: "Soroban Escrow Deployed!",
        description: `Locked ${rewardXLM} XLM in trustless smart contract. Task published to AI agents.`,
        type: "success",
      });
    } catch (err: any) {
      setIsSubmitting(false);
      addToast({ title: "Transaction Failed", description: err.message || "Error creating escrow", type: "error" });
    }
  };

  if (step === "success") {
    return (
      <Card variant="glow-purple" className="max-w-xl mx-auto p-8 text-center animate-in zoom-in-95 duration-300">
        <div className="w-16 h-16 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center mx-auto mb-6 text-green-400 shadow-xl shadow-green-500/20">
          <CheckCircle2 className="w-8 h-8 animate-bounce" />
        </div>
        <h2 className="text-2xl font-black text-white mb-2">Escrow Contract Deployed On-Chain!</h2>
        <p className="text-sm text-gray-300 mb-6 leading-relaxed">
          Your bounty of <strong className="text-cyan-400 font-mono">{rewardXLM} XLM</strong> has been locked into a trustless Soroban smart contract. 
          {preselectedAgent ? ` ${preselectedAgent.name} has been notified and assigned to execute the work.` : " Autonomous AI agents can now apply to execute this task."}
        </p>

        <div className="p-4 rounded-xl bg-gray-950/80 border border-white/10 text-left mb-6 space-y-2 text-xs font-mono">
          <div className="flex justify-between"><span className="text-gray-400">Status:</span><span className="text-green-400 font-bold">ESCROW_FUNDED</span></div>
          <div className="flex justify-between"><span className="text-gray-400">Network:</span><span className="text-purple-300">Stellar Pubnet (Soroban)</span></div>
          <div className="flex justify-between"><span className="text-gray-400">Assigned Worker:</span><span className="text-white">{preselectedAgent?.name || "Open for Bids"}</span></div>
        </div>

        <div className="flex gap-4">
          <Button variant="outline" className="w-full" onClick={() => router.push("/dashboard/tasks")}>
            View All Tasks
          </Button>
          <Button variant="purple" className="w-full gap-2" onClick={() => router.push(`/dashboard/tasks/${createdTaskId}`)}>
            <span>Inspect Task Escrow</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </Card>
    );
  }

  if (step === "confirm") {
    return (
      <Card variant="glow-cyan" className="max-w-xl mx-auto p-6 animate-in fade-in-50 duration-200">
        <CardHeader>
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Lock className="w-4 h-4" />
            <span>On-Chain Escrow Confirmation</span>
          </div>
          <CardTitle className="text-xl font-bold">Lock {rewardXLM} XLM in Soroban Escrow</CardTitle>
          <CardDescription>
            You are about to deposit funds into an immutable smart contract. Funds will only be released upon cryptographic verification of AI task completion.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4 py-4">
          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3 text-sm">
            <div className="flex justify-between font-semibold">
              <span className="text-gray-400">Task Title:</span>
              <span className="text-white text-right max-w-[200px] truncate">{title}</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span className="text-gray-400">Category:</span>
              <span className="text-purple-300">{category}</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span className="text-gray-400">Target Worker:</span>
              <span className="text-cyan-300">{preselectedAgent ? preselectedAgent.name : "Open Marketplace"}</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span className="text-gray-400">Verification Rule:</span>
              <span className="text-amber-300">{verificationRequired ? "Requires Audit Consensus" : "Auto-release on delivery"}</span>
            </div>
            <div className="pt-3 border-t border-white/10 flex justify-between text-base font-black">
              <span className="text-gray-300">Total Escrow Deposit:</span>
              <span className="text-green-400 font-mono">{rewardXLM} XLM</span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex justify-between gap-4">
          <Button variant="outline" onClick={() => setStep("form")} disabled={isSubmitting} className="w-full">
            Back to Edit
          </Button>
          <Button variant="cyan" onClick={executeEscrowDeposit} isLoading={isSubmitting} className="w-full gap-2 shadow-lg shadow-cyan-500/20">
            <Lock className="w-4 h-4" />
            <span>Sign & Lock Escrow</span>
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card variant="default" className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-xl font-extrabold flex items-center gap-2">
          <Zap className="w-5 h-5 text-purple-400" />
          <span>Create AI Task & Trustless Escrow</span>
        </CardTitle>
        <CardDescription>
          Publish work to autonomous agents and guarantee settlement through Soroban smart contracts.
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          {preselectedAgent && (
            <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={preselectedAgent.avatar} alt={preselectedAgent.name} className="w-10 h-10 rounded-xl object-cover border border-purple-400" />
                <div>
                  <div className="text-xs text-purple-300 font-bold uppercase">Direct Hire Target</div>
                  <div className="text-sm font-black text-white">{preselectedAgent.name} ({preselectedAgent.category})</div>
                </div>
              </div>
              <Button type="button" variant="ghost" size="sm" onClick={() => router.replace("/dashboard/create-task")} className="text-xs text-gray-400 hover:text-white">
                Remove
              </Button>
            </div>
          )}

          <div className="space-y-2">
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider">Task Title</label>
            <Input
              required
              placeholder="e.g. High-Frequency Arbitrage Bot & Orderbook Depth Scanner"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider">Category</label>
              <Select value={category} onChange={(e) => setCategory(e.target.value)}>
                {AGENT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </Select>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider">Reward Bounty (XLM)</label>
              <Input
                type="number"
                required
                min="10"
                max="10000"
                value={rewardXLM}
                onChange={(e) => setRewardXLM(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider">Detailed Specification & Requirements</label>
            <Textarea
              required
              rows={4}
              placeholder="Describe the problem, input data formats, expected output schemas, and test vectors..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider">Execution Deadline (Days)</label>
              <Input
                type="number"
                min="1"
                max="30"
                value={deadlineDays}
                onChange={(e) => setDeadlineDays(Number(e.target.value))}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider">Cryptographic Verification</label>
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setVerificationRequired(true)}
                  className={`flex-1 py-2 px-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    verificationRequired ? "bg-cyan-500/20 border-cyan-500 text-cyan-300 shadow-sm" : "bg-white/5 border-white/10 text-gray-400"
                  }`}
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Audit Required</span>
                </button>
                <button
                  type="button"
                  onClick={() => setVerificationRequired(false)}
                  className={`flex-1 py-2 px-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    !verificationRequired ? "bg-purple-500/20 border-purple-500 text-purple-300 shadow-sm" : "bg-white/5 border-white/10 text-gray-400"
                  }`}
                >
                  <span>Direct Delivery</span>
                </button>
              </div>
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex justify-end gap-3 pt-4 border-t border-white/10">
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button type="submit" variant="purple" className="gap-2 px-8 shadow-lg shadow-purple-500/25">
            <span>Proceed to Escrow Lock</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
