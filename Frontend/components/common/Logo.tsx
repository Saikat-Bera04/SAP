"use client";

import React from "react";
import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 font-bold tracking-tight text-white hover:opacity-90 transition-opacity select-none ${className}`}
    >
      <img
        src="/logo.png"
        alt="SAP Logo"
        className="w-10 h-10 rounded-xl object-contain shrink-0 shadow-lg border border-white/10"
      />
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
