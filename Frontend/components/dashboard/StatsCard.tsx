"use client";

import React from "react";
import { Card } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  icon: React.ReactNode;
  subtitle?: string;
  variant?: "default" | "glow-purple" | "glow-cyan" | "glow-green";
}

export function StatsCard({
  title,
  value,
  change,
  isPositive = true,
  icon,
  subtitle,
  variant = "default",
}: StatsCardProps) {
  return (
    <Card variant={variant} className="p-6 relative overflow-hidden group hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">{title}</p>
          <h3 className="text-2xl sm:text-3xl font-black text-white mt-2 tracking-tight group-hover:scale-105 transition-transform origin-left">
            {value}
          </h3>
          {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
        </div>
        <div className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-purple-400 group-hover:bg-purple-500/20 group-hover:text-purple-300 transition-colors shadow-inner">
          {icon}
        </div>
      </div>

      {change && (
        <div className="flex items-center gap-1.5 mt-4 pt-3 border-t border-white/5 text-xs">
          <span
            className={cn(
              "inline-flex items-center font-bold px-1.5 py-0.5 rounded",
              isPositive ? "bg-green-500/15 text-green-400" : "bg-red-500/15 text-red-400"
            )}
          >
            {isPositive ? <ArrowUpRight className="w-3 h-3 mr-0.5" /> : <ArrowDownRight className="w-3 h-3 mr-0.5" />}
            {change}
          </span>
          <span className="text-gray-500">vs last month</span>
        </div>
      )}
    </Card>
  );
}
