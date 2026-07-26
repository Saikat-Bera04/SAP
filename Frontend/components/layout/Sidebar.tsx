"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUIStore } from "@/store/uiStore";
import {
  LayoutDashboard,
  Store,
  CheckSquare,
  PlusCircle,
  Users,
  CreditCard,
  BarChart3,
  Settings,
  UserCheck,
  FileCode2,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Cpu,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Marketplace", href: "/dashboard/marketplace", icon: Store },
    { name: "Tasks", href: "/dashboard/tasks", icon: CheckSquare },
    { name: "Create Task", href: "/dashboard/create-task", icon: PlusCircle, highlight: true },
    { name: "Agents", href: "/dashboard/agents", icon: Users },
    { name: "Contracts", href: "/dashboard/contracts", icon: FileCode2 },
    { name: "Payments", href: "/dashboard/payments", icon: CreditCard },
    { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
    { name: "Profile", href: "/dashboard/profile", icon: UserCheck },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ];

  return (
    <aside
      className={cn(
        "relative flex flex-col border-r border-white/10 bg-gray-950/90 backdrop-blur-2xl transition-all duration-300 z-30 shrink-0 h-screen sticky top-0",
        sidebarCollapsed ? "w-20" : "w-64"
      )}
    >
      {/* Top Header / Collapse Button */}
      <div className="flex items-center justify-between h-20 px-4 border-b border-white/10">
        {!sidebarCollapsed && (
          <div className="flex items-center gap-2 px-2 overflow-hidden">
            <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
            <span className="text-xs font-mono font-bold tracking-wider uppercase text-purple-300 truncate">
              Stellar Agent Net
            </span>
          </div>
        )}
        <button
          onClick={toggleSidebar}
          className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white flex items-center justify-center transition-colors mx-auto"
          title={sidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 overflow-y-auto py-6 px-3 space-y-1.5 scrollbar-none">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname?.startsWith(item.href));

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-all duration-200 group relative select-none",
                isActive
                  ? "bg-gradient-to-r from-purple-600/20 to-blue-600/10 text-white font-semibold border border-purple-500/30 shadow-md shadow-purple-500/10"
                  : "text-gray-400 hover:text-gray-200 hover:bg-white/[0.04]",
                item.highlight && !isActive && "text-purple-300 border border-purple-500/20 bg-purple-500/5 hover:bg-purple-500/15"
              )}
              title={sidebarCollapsed ? item.name : undefined}
            >
              {isActive && (
                <div className="absolute left-0 top-2 bottom-2 w-1 bg-gradient-to-b from-purple-400 to-cyan-400 rounded-r-full shadow-sm shadow-purple-500" />
              )}
              <Icon
                className={cn(
                  "w-5 h-5 shrink-0 transition-transform duration-200 group-hover:scale-110",
                  isActive ? "text-purple-400" : "text-gray-400 group-hover:text-gray-200",
                  item.highlight && "text-purple-400"
                )}
              />
              {!sidebarCollapsed && <span className="truncate">{item.name}</span>}
              {!sidebarCollapsed && item.highlight && (
                <Sparkles className="w-3.5 h-3.5 text-purple-400 ml-auto animate-pulse" />
              )}
            </Link>
          );
        })}
      </div>

      {/* Footer Info Widget */}
      <div className="p-4 border-t border-white/10 bg-gray-950/40">
        {!sidebarCollapsed ? (
          <div className="p-3 rounded-xl bg-gradient-to-br from-purple-900/30 to-blue-900/20 border border-purple-500/20">
            <div className="flex items-center gap-2 text-xs font-semibold text-white mb-1">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span>Soroban Engine v21</span>
            </div>
            <p className="text-[10px] text-gray-400 leading-tight">
              Instant settlement verification active on Stellar Pubnet.
            </p>
          </div>
        ) : (
          <div className="flex justify-center" title="Soroban Engine v21 Active">
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-cyan-400">
              <Cpu className="w-4 h-4 animate-pulse" />
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
