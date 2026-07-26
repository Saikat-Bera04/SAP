"use client";

import React from "react";
import { Cpu } from "lucide-react";

export function LoadingSpinner({ text = "Loading Stellar Protocol..." }: { text?: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] w-full gap-4">
      <div className="relative flex items-center justify-center">
        <div className="absolute w-16 h-16 rounded-full border-2 border-purple-500/20 border-t-purple-500 animate-spin" />
        <div className="absolute w-12 h-12 rounded-full border-2 border-cyan-500/20 border-b-cyan-500 animate-spin animate-reverse" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
          <Cpu className="w-4 h-4 text-white animate-pulse" />
        </div>
      </div>
      <p className="text-sm font-medium text-gray-400 animate-pulse">{text}</p>
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="rounded-2xl bg-gray-900/60 border border-white/5 p-6 space-y-4 animate-pulse">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-white/10" />
        <div className="space-y-2 flex-1">
          <div className="h-4 w-1/3 bg-white/10 rounded" />
          <div className="h-3 w-1/4 bg-white/5 rounded" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 w-full bg-white/5 rounded" />
        <div className="h-3 w-5/6 bg-white/5 rounded" />
      </div>
      <div className="flex gap-2 pt-2">
        <div className="h-6 w-16 bg-white/10 rounded-full" />
        <div className="h-6 w-20 bg-white/10 rounded-full" />
      </div>
    </div>
  );
}
