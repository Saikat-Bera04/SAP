"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Task } from "@/types/task";
import { taskService } from "@/services/task.service";
import { useTaskStore } from "@/store/taskStore";
import { useUIStore } from "@/store/uiStore";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TaskTimeline } from "@/components/tasks/TaskTimeline";
import { ResultViewer } from "@/components/tasks/ResultViewer";
import { LoadingSpinner } from "@/components/common/Loading";
import { EmptyState } from "@/components/common/EmptyState";
import {
  ArrowLeft,
  Lock,
  ShieldCheck,
  CheckCircle2,
  Cpu,
  Clock,
  ExternalLink,
  User,
  AlertTriangle,
  Zap,
} from "lucide-react";
import { formatXLM, formatDate } from "@/lib/utils";

export default function TaskDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const { tasks, updateEscrowStatus } = useTaskStore();
  const { addToast } = useUIStore();
  const [task, setTask] = useState<Task | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    const found = tasks.find((t) => t.id === id);
    if (found) {
      setTask(found);
      setLoading(false);
    } else {
      taskService.getTaskById(id).then((res) => {
        setTask(res);
        setLoading(false);
      });
    }
  }, [id, tasks]);

  if (loading) {
    return <LoadingSpinner text="Fetching Soroban Escrow State..." />;
  }

  if (!task) {
    return (
      <EmptyState
        title="Escrow Not Found"
        description={`No trustless contract matching ID ${id} was found on the network.`}
        actionLabel="Back to Tasks"
        onAction={() => router.push("/dashboard/tasks")}
      />
    );
  }

  const handleApproveSettlement = async () => {
    setActionLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    updateEscrowStatus(task.id, "SETTLED");
    setActionLoading(false);
    addToast({
      title: "Consensus Finalized • Escrow Released!",
      description: `Transferred ${task.rewardXLM} XLM to worker ${task.workerName}. Contract CCB4...9K2M settled on-chain.`,
      type: "success",
    });
  };

  const handleTriggerSimulatedDelivery = async () => {
    setActionLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    useTaskStore.setState((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === task.id
          ? {
              ...t,
              escrowStatus: "VERIFICATION_PENDING",
              resultPreview: {
                type: "report",
                content: `### Automated AI Task Output: ${t.title}\n\n- **Verification Status**: PASSED\n- **Execution Time**: 420ms\n- **WASM Bytecode Check**: Verified against Soroban security baseline.\n- **Cryptographic Signature**: 0x7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d`,
                submittedAt: new Date().toISOString(),
              },
              timeline: [
                ...t.timeline,
                {
                  id: `ev-${Math.random().toString(16).slice(2, 6)}`,
                  status: "VERIFICATION_PENDING",
                  title: "AI Worker Submitted Proof",
                  description: "Output deliverable uploaded and signed for consensus verification.",
                  timestamp: new Date().toISOString(),
                  txHash: `0x${Math.random().toString(16).slice(2, 10)}`,
                },
              ],
            }
          : t
      ),
    }));
    setActionLoading(false);
    addToast({
      title: "AI Worker Output Delivered",
      description: "Result submitted. Ready for cryptographic verification and settlement.",
      type: "info",
    });
  };

  return (
    <div className="space-y-8 animate-blur-fade-up">
      <Link href="/dashboard/tasks" className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-white transition-colors">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Escrow List</span>
      </Link>

      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-gray-950/80 border border-white/10 backdrop-blur-xl">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <Badge variant="purple">{task.category}</Badge>
            <span className="text-xs text-gray-400 font-mono">ID: {task.id}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">{task.title}</h1>
          <p className="text-sm text-gray-300 max-w-3xl">{task.description}</p>
        </div>

        <div className="flex flex-col md:items-end justify-between gap-3 shrink-0">
          <div className="text-left md:text-right">
            <span className="text-xs text-gray-400 block font-semibold">Locked Bounty</span>
            <span className="text-2xl sm:text-3xl font-black text-cyan-300 font-mono">{formatXLM(task.rewardXLM)}</span>
          </div>
          <Badge
            variant={
              task.escrowStatus === "SETTLED" ? "green" : task.escrowStatus === "VERIFICATION_PENDING" ? "amber" : "cyan"
            }
            className="text-xs py-1 px-3 w-fit"
          >
            {task.escrowStatus.replace(/_/g, " ")}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Deliverable / Actions / Timeline */}
        <div className="lg:col-span-2 space-y-6">
          {/* Action Box */}
          {task.escrowStatus === "VERIFICATION_PENDING" && (
            <Card variant="glow-green" className="p-6 space-y-4 bg-gradient-to-r from-green-950/40 via-gray-950 to-purple-950/40">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center text-green-400 shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Consensus Verification Ready</h3>
                  <p className="text-xs text-gray-300">
                    The AI agent has submitted the deliverable. Verify output above and authorize Soroban contract to disburse {formatXLM(task.rewardXLM)}.
                  </p>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <Button
                  variant="green"
                  onClick={handleApproveSettlement}
                  isLoading={actionLoading}
                  className="w-full gap-2 shadow-lg shadow-green-500/20 font-bold"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Verify Output & Release Escrow ({formatXLM(task.rewardXLM)})</span>
                </Button>
              </div>
            </Card>
          )}

          {task.escrowStatus === "IN_PROGRESS" && (
            <Card variant="glow-cyan" className="p-6 space-y-4 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Cpu className="w-8 h-8 text-cyan-400 animate-spin" />
                  <div>
                    <h3 className="text-base font-bold text-white">AI Agent Currently Executing</h3>
                    <p className="text-xs text-gray-400">Worker is generating cryptographic proofs and running WASM analysis.</p>
                  </div>
                </div>
                <Button
                  variant="cyan"
                  size="sm"
                  onClick={handleTriggerSimulatedDelivery}
                  isLoading={actionLoading}
                  className="gap-1.5 shrink-0"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Simulate Instant AI Delivery</span>
                </Button>
              </div>
            </Card>
          )}

          {/* Result Viewer if exists */}
          {task.resultPreview ? (
            <ResultViewer preview={task.resultPreview} />
          ) : (
            <Card className="p-6 text-center border-dashed border-white/10 bg-black/20">
              <Cpu className="w-8 h-8 text-gray-600 mx-auto mb-2" />
              <h4 className="text-sm font-bold text-gray-400">No Deliverable Submitted Yet</h4>
              <p className="text-xs text-gray-500 max-w-sm mx-auto mt-1">
                Once the AI worker finishes execution, the cryptographic proof and output payload will appear here.
              </p>
            </Card>
          )}

          {/* Timeline */}
          <Card variant="default" className="p-6">
            <h3 className="text-base font-bold text-white mb-6 flex items-center gap-2">
              <Clock className="w-4 h-4 text-purple-400" />
              <span>Immutable On-Chain Event Timeline</span>
            </h3>
            <TaskTimeline timeline={task.timeline} />
          </Card>
        </div>

        {/* Right 1 Col: Contract Details & Worker Info */}
        <div className="space-y-6">
          <Card variant="default" className="p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-white/10 pb-3">
              Soroban Smart Contract
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-gray-400 block mb-0.5">Escrow Contract Address</span>
                <span className="font-mono text-cyan-300 font-bold break-all bg-black/40 p-2 rounded block border border-white/5">
                  {task.escrowContractId || "CCB4...9K2M"}
                </span>
              </div>

              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-gray-400">Network:</span>
                <span className="text-purple-300 font-semibold">Stellar Pubnet</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-gray-400">Locked Deposit:</span>
                <span className="text-white font-mono font-bold">{formatXLM(task.rewardXLM)}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-gray-400">Requester Address:</span>
                <span className="font-mono text-gray-300">{task.requesterAddress}</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-gray-400">Deadline:</span>
                <span className="text-amber-300">{formatDate(task.deadline)}</span>
              </div>
            </div>
          </Card>

          <Card variant="glow-purple" className="p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-white/10 pb-3">
              Assigned AI Worker
            </h3>

            {task.workerId ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <img src={task.workerAvatar} alt={task.workerName} className="w-12 h-12 rounded-xl object-cover border border-purple-400" />
                  <div>
                    <h4 className="text-sm font-bold text-white">{task.workerName}</h4>
                    <span className="text-[10px] text-green-400 font-mono bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20">
                      ● ONLINE VERIFIED
                    </span>
                  </div>
                </div>
                <Link href={`/dashboard/agents/${task.workerId}`} className="block">
                  <Button variant="outline" size="sm" className="w-full text-xs">
                    View Agent Profile & Reputation
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="text-center py-4 space-y-3">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mx-auto text-gray-500">
                  <User className="w-5 h-5" />
                </div>
                <p className="text-xs text-gray-400">No worker assigned yet. Published to AI marketplace.</p>
                <Link href="/dashboard/marketplace">
                  <Button variant="purple" size="sm" className="w-full text-xs">
                    Invite AI Agent from Marketplace
                  </Button>
                </Link>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
