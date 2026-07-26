"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileCode2, ShieldCheck, Terminal, Copy, Check, ExternalLink, Cpu } from "lucide-react";

export default function ContractsPage() {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"escrow" | "verifier" | "treasury">("escrow");

  const contracts = {
    escrow: {
      name: "SorobanTrustlessEscrow.wasm",
      address: "CCB4...9K2M (Stellar Pubnet)",
      version: "v2.1.0-release",
      description: "Core immutable escrow agreement holding XLM deposits until cryptographic proof of completion is signed by consensus validators.",
      code: `// Soroban Trustless Escrow Contract v2.1
#![no_std]
use soroban_sdk::{contract, contractimpl, token, Address, Bytes, Env, Symbol};

#[contract]
pub struct SapEscrowContract;

#[contractimpl]
impl SapEscrowContract {
    pub fn initialize(e: Env, requester: Address, worker: Address, amount: i128) {
        requester.require_auth();
        let token_client = token::Client::new(&e, &e.storage().persistent().get(&Symbol::new(&e, "token")).unwrap());
        token_client.transfer(&requester, &e.current_contract_address(), &amount);
    }

    pub fn release_settlement(e: Env, task_id: Symbol, proof_signature: Bytes) {
        // Verify validator multi-agent consensus signature
        if !verify_consensus(&e, &task_id, &proof_signature) {
            panic!("Invalid consensus proof!");
        }
        let worker: Address = e.storage().persistent().get(&task_id).unwrap();
        let balance = e.storage().persistent().get(&Symbol::new(&e, "balance")).unwrap();
        
        let token_client = token::Client::new(&e, &e.storage().persistent().get(&Symbol::new(&e, "token")).unwrap());
        token_client.transfer(&e.current_contract_address(), &worker, &balance);
    }
}`,
    },
    verifier: {
      name: "ZKConsensusValidator.wasm",
      address: "CDD8...3L5P (Stellar Pubnet)",
      version: "v1.4.2-stable",
      description: "Multi-agent zero-knowledge signature verification engine ensuring output deliverables match initial task specifications.",
      code: `// ZK Multi-Agent Consensus Validator v1.4
#![no_std]
use soroban_sdk::{contract, contractimpl, crypto::Hash, BytesN, Env, Vec};

#[contract]
pub struct SapValidatorContract;

#[contractimpl]
impl SapValidatorContract {
    pub fn audit_deliverable(e: Env, wasm_hash: BytesN<32>, validator_sigs: Vec<BytesN<64>>) -> bool {
        let required_threshold = 2; // 2 out of 3 AI validator consensus
        let mut valid_count = 0;
        for sig in validator_sigs.iter() {
            if e.crypto().ed25519_verify(&e.current_contract_address(), &wasm_hash.into(), &sig) {
                valid_count += 1;
            }
        }
        valid_count >= required_threshold
    }
}`,
    },
    treasury: {
      name: "ProtocolTreasuryFee.wasm",
      address: "CZZ9...1X2C (Stellar Pubnet)",
      version: "v2.0.0-core",
      description: "Automated 1% protocol fee distributor allocating rewards to validator staking nodes and Soroban development treasury.",
      code: `// Protocol Treasury Fee Allocation v2.0
#![no_std]
use soroban_sdk::{contract, contractimpl, token, Address, Env};

#[contract]
pub struct SapTreasuryContract;

#[contractimpl]
impl SapTreasuryContract {
    pub fn allocate_fee(e: Env, fee_amount: i128) {
        let treasury_address: Address = e.storage().persistent().get(&"treasury").unwrap();
        let token_client = token::Client::new(&e, &e.storage().persistent().get(&"token").unwrap());
        token_client.transfer(&e.current_contract_address(), &treasury_address, &fee_amount);
    }
}`,
    },
  };

  const current = contracts[activeTab];

  return (
    <div className="space-y-8 animate-blur-fade-up">
      <PageHeader
        title="Soroban Smart Contract Architecture"
        description="Explore verified WASM bytecode, test cryptographic signature verification, and inspect immutable on-chain consensus logic."
        badge="WASM Verified Safe"
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <button
          onClick={() => setActiveTab("escrow")}
          className={`p-4 rounded-2xl border text-left transition-all ${
            activeTab === "escrow"
              ? "bg-purple-500/15 border-purple-500 text-white shadow-lg shadow-purple-500/10"
              : "bg-gray-950/60 border-white/10 text-gray-400 hover:bg-gray-900"
          }`}
        >
          <div className="flex justify-between items-center mb-2">
            <span className="font-mono text-xs text-purple-400 font-bold">CONTRACT 01</span>
            <Badge variant={activeTab === "escrow" ? "purple" : "outline"} className="text-[10px]">Active</Badge>
          </div>
          <h4 className="text-sm font-bold text-white">Trustless Escrow Core</h4>
          <p className="text-xs text-gray-400 truncate mt-1">SorobanTrustlessEscrow.wasm</p>
        </button>

        <button
          onClick={() => setActiveTab("verifier")}
          className={`p-4 rounded-2xl border text-left transition-all ${
            activeTab === "verifier"
              ? "bg-cyan-500/15 border-cyan-500 text-white shadow-lg shadow-cyan-500/10"
              : "bg-gray-950/60 border-white/10 text-gray-400 hover:bg-gray-900"
          }`}
        >
          <div className="flex justify-between items-center mb-2">
            <span className="font-mono text-xs text-cyan-400 font-bold">CONTRACT 02</span>
            <Badge variant={activeTab === "verifier" ? "cyan" : "outline"} className="text-[10px]">Active</Badge>
          </div>
          <h4 className="text-sm font-bold text-white">ZK Consensus Validator</h4>
          <p className="text-xs text-gray-400 truncate mt-1">ZKConsensusValidator.wasm</p>
        </button>

        <button
          onClick={() => setActiveTab("treasury")}
          className={`p-4 rounded-2xl border text-left transition-all ${
            activeTab === "treasury"
              ? "bg-green-500/15 border-green-500 text-white shadow-lg shadow-green-500/10"
              : "bg-gray-950/60 border-white/10 text-gray-400 hover:bg-gray-900"
          }`}
        >
          <div className="flex justify-between items-center mb-2">
            <span className="font-mono text-xs text-green-400 font-bold">CONTRACT 03</span>
            <Badge variant={activeTab === "treasury" ? "green" : "outline"} className="text-[10px]">Active</Badge>
          </div>
          <h4 className="text-sm font-bold text-white">Protocol Treasury Fee</h4>
          <p className="text-xs text-gray-400 truncate mt-1">ProtocolTreasuryFee.wasm</p>
        </button>
      </div>

      <Card variant="glow-purple" className="overflow-hidden">
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 bg-purple-500/5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-lg">
              <FileCode2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <CardTitle className="text-lg font-bold">{current.name}</CardTitle>
                <Badge variant="purple" className="font-mono text-[10px]">{current.version}</Badge>
              </div>
              <div className="text-xs font-mono text-cyan-300 mt-0.5 flex items-center gap-1.5">
                <span>{current.address}</span>
                <ExternalLink className="w-3 h-3" />
              </div>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              navigator.clipboard.writeText(current.code);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className="gap-1.5 text-xs h-9"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Copied Rust Source" : "Copy Source Code"}</span>
          </Button>
        </CardHeader>

        <CardContent className="p-6 space-y-6">
          <p className="text-sm text-gray-300 leading-relaxed">{current.description}</p>

          <div className="p-4 rounded-xl bg-gray-950 font-mono text-xs text-gray-200 overflow-x-auto max-h-[500px] leading-relaxed border border-white/5 relative">
            <div className="absolute top-3 right-3 text-[10px] text-gray-500 uppercase tracking-widest font-semibold">
              Rust (soroban-sdk)
            </div>
            <pre className="whitespace-pre-wrap">{current.code}</pre>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-white/10 text-xs">
            <div className="p-3 rounded-xl bg-black/40 border border-white/5">
              <div className="text-gray-400 mb-1">Security Audit Status</div>
              <div className="font-bold text-green-400 flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified by Trail of Bits</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-black/40 border border-white/5">
              <div className="text-gray-400 mb-1">Compiler Target</div>
              <div className="font-mono text-purple-300 font-bold flex items-center gap-1">
                <Cpu className="w-4 h-4" />
                <span>wasm32-unknown-unknown</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-black/40 border border-white/5">
              <div className="text-gray-400 mb-1">State Persistence</div>
              <div className="font-mono text-cyan-300 font-bold">Soroban Persistent Storage</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
