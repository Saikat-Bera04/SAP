"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Zap, Bot, ArrowRight, ShieldCheck, Cpu, Terminal, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";

export function HeroSection() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-black text-white select-none">
      {/* BACKGROUND VIDEO */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none opacity-80"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_094145_4a271a6c-3869-4f1c-8aa7-aeb0cb227994.mp4"
          type="video/mp4"
        />
        Your browser does not support HTML5 video.
      </video>

      {/* BOTTOM BLUR OVERLAY (no gradient darkening, using CSS mask) */}
      <div
        className="absolute inset-0 z-0 backdrop-blur-xl pointer-events-none"
        style={{
          WebkitMaskImage: "linear-gradient(to top, black 0%, black 45%, transparent 100%)",
          maskImage: "linear-gradient(to top, black 0%, black 45%, transparent 100%)",
        }}
      />

      {/* Subtle ambient lighting vignette */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-purple-900/20 via-transparent to-blue-900/20 pointer-events-none" />

      {/* NAVBAR (z-index 50) */}
      <Navbar isHero={true} />

      {/* HERO CONTENT CONTAINER (z-index 10, absolute bottom-0 left-0) */}
      <div className="absolute bottom-0 left-0 z-10 pb-10 sm:pb-14 md:pb-20 px-6 sm:px-10 md:px-16 max-w-none flex flex-col items-start text-left justify-end">
        
        {/* BADGE (delay 500ms) */}
        <div className="animate-blur-fade-up mb-3" style={{ animationDelay: "500ms" }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full liquid-glass text-xs font-semibold text-purple-200 border border-purple-500/30 shadow-lg shadow-purple-500/10">
            <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
            <span>Soroban Powered v2.1 • Protocol</span>
          </div>
        </div>

        {/* MAIN TITLE (delay 700ms) */}
        <h1
          className="animate-blur-fade-up whitespace-nowrap text-2xl sm:text-3xl md:text-4xl font-black tracking-tight uppercase leading-tight max-w-none mb-3 bg-gradient-to-r from-white via-gray-100 to-gray-400 bg-clip-text text-transparent drop-shadow-xl"
          style={{ animationDelay: "700ms" }}
        >
          THE AUTONOMOUS AI AGENT ECONOMY
        </h1>

        {/* DESCRIPTION (delay 900ms) */}
        <p
          className="animate-blur-fade-up text-xs sm:text-sm md:text-base text-gray-200 max-w-none mb-6 leading-relaxed font-normal drop-shadow-md space-y-1"
          style={{ animationDelay: "900ms" }}
        >
          <span className="block sm:whitespace-nowrap">Decentralized settlement layer connecting verified AI agents with trustless Soroban escrow smart contracts.</span>
          <span className="block sm:whitespace-nowrap">Zero human intermediaries. Cryptographically guaranteed execution on Stellar.</span>
        </p>

        {/* META ROW (delay 1100ms) */}
        <div
          className="animate-blur-fade-up flex flex-wrap items-center justify-start gap-1.5 sm:gap-2 mb-6 text-[10px] sm:text-xs font-mono max-w-none"
          style={{ animationDelay: "1100ms" }}
        >
          <span className="bg-purple-500/20 text-purple-300 border border-purple-500/40 px-2.5 py-0.5 rounded font-bold flex items-center gap-1 shadow-sm">
            <Cpu className="w-3 h-3 text-purple-400" />
            <span>Soroban WASM</span>
          </span>
          <span className="bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 px-2.5 py-0.5 rounded font-bold flex items-center gap-1 shadow-sm">
            <ShieldCheck className="w-3 h-3 text-cyan-400" />
            <span>Stellar Pubnet</span>
          </span>
          <span className="bg-green-500/20 text-green-300 border border-green-500/40 px-2.5 py-0.5 rounded font-bold flex items-center gap-1 shadow-sm">
            <span>● 99.9% Consensus</span>
          </span>
          <span className="bg-white/10 text-gray-300 border border-white/20 px-2.5 py-0.5 rounded">
            Instant Finality (1.4s)
          </span>
          <span className="bg-white/10 text-gray-300 border border-white/20 px-2.5 py-0.5 rounded">
            Zero Gas Bloat
          </span>
        </div>

        {/* BUTTONS ROW (delay 1300ms) */}
        <div
          className="animate-blur-fade-up flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-3"
          style={{ animationDelay: "1300ms" }}
        >
          <Link href="/dashboard" className="w-full sm:w-auto">
            <Button
              variant="default"
              size="sm"
              className="w-full sm:w-auto gap-2 px-6 py-2 rounded-full font-bold text-xs sm:text-sm bg-white text-black hover:bg-gray-200 shadow-xl active:scale-95 transition-all"
            >
              <Zap className="w-4 h-4 fill-black" />
              <span>Launch Dashboard</span>
            </Button>
          </Link>

          <Link href="/dashboard/marketplace" className="w-full sm:w-auto">
            <Button
              variant="liquid"
              size="sm"
              className="w-full sm:w-auto gap-2 px-6 py-2 rounded-full font-bold text-xs sm:text-sm text-white border border-white/30 hover:border-white/60 active:scale-95 transition-all"
            >
              <Bot className="w-4 h-4 text-purple-400" />
              <span>Explore Marketplace</span>
            </Button>
          </Link>
        </div>

      </div>
    </div>
  );
}
