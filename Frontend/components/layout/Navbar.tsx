"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu, X, Cpu, User, ArrowRight } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { ConnectWallet } from "@/components/wallet/ConnectWallet";
import { useUIStore } from "@/store/uiStore";
import { cn } from "@/lib/utils";

export function Navbar({ isHero = false }: { isHero?: boolean }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { setWalletModalOpen } = useUIStore();

  const navLinks = [
    { name: "Marketplace", href: "/dashboard/marketplace", delay: "100ms" },
    { name: "Tasks", href: "/dashboard/tasks", delay: "150ms" },
    { name: "Agents", href: "/dashboard/agents", delay: "200ms" },
    { name: "Payments", href: "/dashboard/payments", delay: "250ms" },
    { name: "Analytics", href: "/dashboard/analytics", delay: "300ms" },
  ];

  return (
    <header className={cn("relative z-50 w-full transition-all duration-300", isHero ? "bg-transparent" : "bg-gray-950/80 border-b border-white/10 backdrop-blur-xl")}>
      <nav className="flex items-center justify-between px-4 sm:px-6 md:px-12 py-4 md:py-6">
        {/* Left: Brand Logo */}
        <div className="animate-blur-fade-up" style={{ animationDelay: "0ms" }}>
          <Logo />
        </div>

        {/* Center: Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname?.startsWith(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors animate-blur-fade-up select-none",
                  isActive ? "text-purple-400 font-bold" : "text-gray-300 hover:text-white"
                )}
                style={{ animationDelay: link.delay }}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          {/* Search Pill Button */}
          <Link
            href="/dashboard/marketplace"
            className="hidden sm:inline-flex items-center gap-2 rounded-full liquid-glass px-4 md:px-6 py-2 text-sm text-gray-200 hover:text-white transition-all duration-300 animate-blur-fade-up active:scale-95 group"
            style={{ animationDelay: "350ms" }}
          >
            <Search className="w-[18px] h-[18px] text-gray-400 group-hover:text-purple-400 transition-colors" />
            <span>Search</span>
          </Link>

          {/* Connect Wallet Button */}
          <div className="hidden sm:block animate-blur-fade-up" style={{ animationDelay: "400ms" }}>
            <ConnectWallet variant="liquid" />
          </div>

          {/* Hamburger Menu Button (Below lg) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-10 h-10 rounded-full liquid-glass flex items-center justify-center text-white transition-transform active:scale-95 animate-blur-fade-up relative overflow-hidden"
            style={{ animationDelay: "350ms" }}
            aria-label="Toggle Mobile Menu"
          >
            <div className={cn("absolute inset-0 flex items-center justify-center transition-all duration-500 ease-out", mobileMenuOpen ? "rotate-180 opacity-0 scale-50" : "rotate-0 opacity-100 scale-100")}>
              <Menu className="w-5 h-5" />
            </div>
            <div className={cn("absolute inset-0 flex items-center justify-center transition-all duration-500 ease-out", mobileMenuOpen ? "rotate-0 opacity-100 scale-100" : "-rotate-180 opacity-0 scale-50")}>
              <X className="w-5 h-5" />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <div
        className={cn(
          "lg:hidden absolute left-0 right-0 top-[72px] z-40 bg-gray-900/95 backdrop-blur-2xl border-t border-b border-gray-800 shadow-2xl transition-all duration-500 ease-out px-4 py-6 space-y-3 overflow-hidden",
          mobileMenuOpen ? "translate-y-0 opacity-100 max-h-[500px]" : "-translate-y-4 opacity-0 max-h-0 pointer-events-none py-0 border-transparent"
        )}
      >
        <div className="grid gap-2">
          {navLinks.map((link, idx) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between py-3 px-4 rounded-xl text-sm font-semibold text-gray-200 hover:text-white hover:bg-gray-800/60 transition-all"
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              <span>{link.name}</span>
              <ArrowRight className="w-4 h-4 text-gray-500" />
            </Link>
          ))}
        </div>

        <div className="pt-4 border-t border-gray-800 flex flex-col sm:hidden gap-3">
          <Link
            href="/dashboard/marketplace"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full flex items-center justify-center gap-2 rounded-xl liquid-glass py-3 text-sm font-medium text-white"
          >
            <Search className="w-4 h-4 text-purple-400" />
            <span>Search Agents</span>
          </Link>
          <div className="w-full flex justify-center">
            <ConnectWallet variant="purple" />
          </div>
        </div>
      </div>
    </header>
  );
}
