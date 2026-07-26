"use client";

import React from "react";
import { TimelineEvent } from "@/types/task";
import { CheckCircle2, Lock, Cpu, ShieldAlert, ExternalLink, Clock } from "lucide-react";

export function TaskTimeline({ timeline }: { timeline: TimelineEvent[] }) {
  const getEventIcon = (status: string) => {
    switch (status) {
      case "CREATED":
        return <Clock className="w-4 h-4 text-gray-400" />;
      case "ESCROW_FUNDED":
        return <Lock className="w-4 h-4 text-cyan-400" />;
      case "IN_PROGRESS":
        return <Cpu className="w-4 h-4 text-blue-400 animate-spin" />;
      case "VERIFICATION_PENDING":
        return <ShieldAlert className="w-4 h-4 text-amber-400" />;
      case "SETTLED":
        return <CheckCircle2 className="w-4 h-4 text-green-400" />;
      default:
        return <Clock className="w-4 h-4 text-purple-400" />;
    }
  };

  return (
    <div className="space-y-6 relative before:absolute before:left-5 before:top-4 before:bottom-4 before:w-0.5 before:bg-gradient-to-b before:from-purple-500 before:via-cyan-500 before:to-gray-800">
      {timeline.map((ev, idx) => (
        <div key={ev.id} className="relative flex items-start gap-4 pl-2 group">
          <div className="w-7 h-7 rounded-full bg-gray-950 border-2 border-white/20 flex items-center justify-center shrink-0 z-10 group-hover:border-purple-400 group-hover:scale-110 transition-all shadow-md">
            {getEventIcon(ev.status)}
          </div>

          <div className="flex-1 p-4 rounded-xl bg-gray-900/60 border border-white/10 group-hover:border-white/20 transition-all shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
              <h4 className="text-sm font-bold text-white">{ev.title}</h4>
              <span className="text-xs text-gray-500 font-mono">
                {new Date(ev.timestamp).toLocaleString()}
              </span>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">{ev.description}</p>

            {ev.txHash && (
              <div className="mt-2 pt-2 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Stellar Consensus Tx</span>
                <span className="text-xs font-mono text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer">
                  <span>{ev.txHash}</span>
                  <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
