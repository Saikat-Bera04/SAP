"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, ShieldAlert, Cpu, ArrowRight, ExternalLink } from "lucide-react";
import { useTaskStore } from "@/store/taskStore";
import Link from "next/link";

export function ActivityFeed() {
  const { tasks } = useTaskStore();

  const recentEvents = tasks
    .flatMap((t) =>
      t.timeline.map((ev) => ({
        ...ev,
        taskId: t.id,
        taskTitle: t.title,
      }))
    )
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 5);

  return (
    <Card variant="default" className="flex flex-col h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-white/5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <CardTitle className="text-base font-bold">Live On-Chain Settlement Stream</CardTitle>
        </div>
        <Link href="/dashboard/payments" className="text-xs text-purple-400 hover:text-purple-300 flex items-center gap-1 font-medium">
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </CardHeader>
      <CardContent className="p-4 space-y-4 flex-1 overflow-y-auto max-h-[400px]">
        {recentEvents.map((ev, idx) => (
          <div
            key={`${ev.id}-${idx}`}
            className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0 mt-0.5">
              {ev.status === "SETTLED" ? (
                <CheckCircle2 className="w-4 h-4 text-green-400" />
              ) : ev.status === "VERIFICATION_PENDING" ? (
                <ShieldAlert className="w-4 h-4 text-amber-400" />
              ) : (
                <Cpu className="w-4 h-4 text-cyan-400" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-white truncate">{ev.title}</span>
                <span className="text-[10px] text-gray-500 shrink-0">
                  {new Date(ev.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </span>
              </div>
              <p className="text-xs text-gray-400 truncate mt-0.5">{ev.taskTitle}</p>
              <div className="flex items-center justify-between mt-2">
                <Badge
                  variant={
                    ev.status === "SETTLED" ? "green" : ev.status === "VERIFICATION_PENDING" ? "amber" : "purple"
                  }
                >
                  {ev.status.replace(/_/g, " ")}
                </Badge>
                {ev.txHash && (
                  <span className="text-[10px] font-mono text-gray-500 hover:text-cyan-400 flex items-center gap-1 cursor-pointer">
                    <span>{ev.txHash}</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
