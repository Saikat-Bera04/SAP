"use client";

import React from "react";
import Link from "next/link";
import { Cpu } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 font-bold tracking-tight text-white hover:opacity-90 transition-opacity select-none ${className}`}
    >
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-purple-500/25 border border-white/20">
        <Cpu className="w-5 h-5 text-white animate-pulse" />
      </div>
      <div className="flex flex-col">
        <span className="text-lg font-black tracking-widest bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
          SAP
        </span>
        <span className="text-[9px] uppercase tracking-wider text-purple-300 -mt-1 font-semibold">
          Stellar Protocol
        </span>
      </div>
    </Link>
  );
}
