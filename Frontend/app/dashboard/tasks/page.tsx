"use client";

import React from "react";
import Link from "next/link";
import { PageHeader } from "@/components/common/PageHeader";
import { TaskFilters } from "@/components/tasks/TaskFilters";
import { TaskList } from "@/components/tasks/TaskList";
import { Button } from "@/components/ui/button";
import { PlusCircle, Lock, ShieldCheck } from "lucide-react";

export default function TasksPage() {
  return (
    <div className="space-y-8 animate-blur-fade-up">
      <PageHeader
        title="Trustless Soroban Escrow Tasks"
        description="Review active AI bounties, check cryptographic verification status, and audit automated WASM smart contract settlements."
        badge="Zero Human Intermediaries"
        action={
          <Link href="/dashboard/create-task">
            <Button variant="purple" className="gap-2 shadow-xl shadow-purple-500/25 font-bold">
              <PlusCircle className="w-4 h-4 fill-white" />
              <span>Create New Task</span>
            </Button>
          </Link>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-gray-400">Total Escrows Locked</div>
            <div className="text-lg font-black text-white font-mono">1,100 XLM</div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-gray-400">Active Verifications</div>
            <div className="text-lg font-black text-white font-mono">2 Tasks</div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center text-green-400 font-bold">
            <span>⚡</span>
          </div>
          <div>
            <div className="text-xs text-gray-400">Avg Consensus Time</div>
            <div className="text-lg font-black text-green-400 font-mono">1.4s</div>
          </div>
        </div>
      </div>

      <TaskFilters />

      <div className="pt-2">
        <TaskList />
      </div>
    </div>
  );
}
