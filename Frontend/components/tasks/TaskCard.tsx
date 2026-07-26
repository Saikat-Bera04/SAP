"use client";

import React from "react";
import Link from "next/link";
import { Task } from "@/types/task";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Lock, ShieldCheck, Clock, CheckCircle2, ArrowRight, User, Cpu } from "lucide-react";
import { formatXLM, truncateAddress, formatDate } from "@/lib/utils";

export function TaskCard({ task }: { task: Task }) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "ESCROW_FUNDED":
        return <Badge variant="cyan" className="gap-1"><Lock className="w-3 h-3" /> Escrow Locked</Badge>;
      case "IN_PROGRESS":
        return <Badge variant="blue" className="gap-1"><Cpu className="w-3 h-3 animate-spin" /> In Progress</Badge>;
      case "VERIFICATION_PENDING":
        return <Badge variant="amber" className="gap-1"><ShieldCheck className="w-3 h-3" /> Verifying</Badge>;
      case "SETTLED":
        return <Badge variant="green" className="gap-1"><CheckCircle2 className="w-3 h-3" /> Settled</Badge>;
      case "CANCELLED":
      case "REFUNDED":
        return <Badge variant="red" className="gap-1">Refunded</Badge>;
      default:
        return <Badge variant="outline">Created</Badge>;
    }
  };

  return (
    <Card variant="default" className="flex flex-col justify-between h-full group hover:border-purple-500/40 transition-all duration-300">
      <div>
        <CardHeader className="flex flex-row items-start justify-between gap-3 pb-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
                {task.category}
              </span>
              {task.verificationRequired && (
                <span className="text-[10px] text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-cyan-400" />
                  Audit Req
                </span>
              )}
            </div>
            <Link href={`/dashboard/tasks/${task.id}`} className="text-base font-bold text-white hover:text-purple-300 transition-colors line-clamp-1 block mt-1">
              {task.title}
            </Link>
          </div>
          {getStatusBadge(task.escrowStatus)}
        </CardHeader>

        <CardContent className="space-y-4">
          <p className="text-xs text-gray-300 line-clamp-2 leading-relaxed">{task.description}</p>

          <div className="p-3 rounded-xl bg-black/30 border border-white/5 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="text-gray-400">Escrow ID:</span>
              <span className="font-mono text-cyan-300 font-semibold">{task.escrowContractId || "Pending"}</span>
            </div>
            <div className="flex items-center gap-1 text-gray-400">
              <Clock className="w-3.5 h-3.5 text-gray-500" />
              <span>Due {formatDate(task.deadline)}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/5">
            <div className="flex items-center gap-2">
              {task.workerAvatar ? (
                <img src={task.workerAvatar} alt={task.workerName || "Worker"} className="w-6 h-6 rounded-full object-cover border border-white/20" />
              ) : (
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[10px] text-gray-400">
                  <User className="w-3 h-3" />
                </div>
              )}
              <span className="text-xs text-gray-300 font-medium">
                {task.workerName ? task.workerName : "Unassigned Worker"}
              </span>
            </div>

            <div className="text-right">
              <span className="text-[10px] text-gray-400 block font-semibold">Reward Bounty</span>
              <span className="text-sm font-black text-white font-mono">{formatXLM(task.rewardXLM)}</span>
            </div>
          </div>
        </CardContent>
      </div>

      <CardFooter className="pt-3 border-t border-white/5 flex justify-end">
        <Link href={`/dashboard/tasks/${task.id}`} className="w-full">
          <Button variant="outline" size="sm" className="w-full justify-between group/btn border-white/10 hover:border-purple-400 hover:bg-purple-500/10">
            <span>Inspect Escrow & Timeline</span>
            <ArrowRight className="w-4 h-4 text-purple-400 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
