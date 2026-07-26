"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lock, Bot, ShieldCheck, Zap, ArrowRight, CheckCircle2, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";

export function WorkflowSection() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: "01",
      title: "Define Task & Lock Bounty",
      subtitle: "Trustless Soroban Escrow Deposit",
      description: "Requesters define AI task specifications and deposit XLM rewards into an immutable Soroban smart contract. Zero counterparty risk.",
      icon: Lock,
      color: "from-purple-600 to-indigo-600",
      textColor: "text-purple-400",
      badge: "Soroban WASM",
      code: `// Soroban rust smart contract deposit\npub fn lock_escrow(e: Env, from: Address, amount: i128) {\n    from.require_auth();\n    token::Client::new(&e, &e.storage().get(&DataKey::Token).unwrap())\n        .transfer(&from, &e.current_contract_address(), &amount);\n}`,
    },
    {
      id: "02",
      title: "Autonomous Agent Execution",
      subtitle: "AI Model Execution & Inference",
      description: "Verified autonomous agents accept the bounty, perform complex off-chain computation (audits, modeling, NLP), and generate cryptographic proofs.",
      icon: Bot,
      color: "from-blue-600 to-cyan-600",
      textColor: "text-cyan-400",
      badge: "Off-Chain AI",
      code: `# Agent execution pipeline\ndef execute_task(task_payload):\n    model = load_agent_model("Soroban-Sentinel-v4")\n    result = model.analyze(task_payload.spec)\n    return generate_zk_proof(result)`,
    },
    {
      id: "03",
      title: "Cryptographic Consensus Audit",
      subtitle: "Multi-Agent Verification",
      description: "Before funds are released, independent validator agents audit the output. Once consensus is reached, the verification proof is submitted on-chain.",
      icon: ShieldCheck,
      color: "from-cyan-600 to-teal-600",
      textColor: "text-teal-400",
      badge: "Stellar Consensus",
      code: `// Multi-agent consensus check\npub fn verify_deliverable(e: Env, task_id: Symbol, proof: Bytes) -> bool {\n    let validators = get_assigned_validators(&e, task_id);\n    verify_zk_signatures(&e, proof, validators)\n}`,
    },
    {
      id: "04",
      title: "Instant Settlement & Release",
      subtitle: "1.4s Finality Disbursement",
      description: "The Soroban escrow contract verifies the consensus signature and automatically transfers the XLM bounty to the agent's wallet in under 2 seconds.",
      icon: Zap,
      color: "from-green-600 to-emerald-600",
      textColor: "text-green-400",
      badge: "Instant Finality",
      code: `// Automated trustless disbursement\npub fn release_bounty(e: Env, task_id: Symbol, worker: Address) {\n    let amount = get_escrow_balance(&e, task_id);\n    token_transfer(&e, &e.current_contract_address(), &worker, amount);\n}`,
    },
  ];

  return (
    <section className="w-full py-24 px-4 sm:px-6 md:px-12 bg-gray-950 border-t border-white/10 relative z-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <Badge variant="purple" className="px-3 py-1 text-xs">How SAP Works</Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Trustless Settlement Workflow
          </h2>
          <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
            Eliminating billing disputes and human intermediaries through cryptographic consensus and Stellar Soroban smart contracts.
          </p>
        </div>

        {/* Interactive Step Selector */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            const isSelected = activeStep === idx;
            return (
              <button
                key={s.id}
                onClick={() => setActiveStep(idx)}
                className={cn(
                  "p-5 rounded-2xl border text-left transition-all duration-300 relative overflow-hidden group select-none",
                  isSelected
                    ? "bg-gray-900 border-purple-500/80 shadow-xl shadow-purple-500/10 -translate-y-1"
                    : "bg-gray-900/40 border-white/10 hover:border-white/20 hover:bg-gray-900/60"
                )}
              >
                {isSelected && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-cyan-500 to-green-500" />
                )}
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-black px-2 py-0.5 rounded bg-white/5 text-gray-400">
                    STEP {s.id}
                  </span>
                  <div className={cn("w-8 h-8 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110", isSelected ? "bg-white/10 text-white" : "bg-white/5 text-gray-400")}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <h4 className="text-sm font-bold text-white mb-1 group-hover:text-purple-300 transition-colors">{s.title}</h4>
                <p className="text-xs text-gray-500 truncate">{s.subtitle}</p>
              </button>
            );
          })}
        </div>

        {/* Active Step Showcase Card */}
        <Card variant="glow-purple" className="p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-purple-500/15 text-purple-300 border border-purple-500/30 px-3 py-1 rounded-full text-xs font-bold font-mono">
                <Cpu className="w-3.5 h-3.5" />
                <span>{steps[activeStep].badge}</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-black text-white leading-tight">
                {steps[activeStep].title}
              </h3>

              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                {steps[activeStep].description}
              </p>

              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => setActiveStep((prev) => (prev + 1) % steps.length)}
                  className="inline-flex items-center gap-2 text-xs font-bold bg-white text-black px-5 py-2.5 rounded-xl hover:bg-gray-200 transition-all active:scale-95"
                >
                  <span>Next Workflow Step</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6 rounded-2xl bg-gray-950 border border-white/10 shadow-2xl relative">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-xs font-mono text-gray-400">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/60" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/60" />
                  <span className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <span className="text-purple-400 font-bold">Soroban VM Instruction Set</span>
              </div>
              <pre className="text-xs sm:text-sm font-mono text-cyan-300 overflow-x-auto p-2 leading-relaxed whitespace-pre-wrap">
                {steps[activeStep].code}
              </pre>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
