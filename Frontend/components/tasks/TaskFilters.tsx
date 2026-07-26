"use client";

import React from "react";
import { useTaskStore } from "@/store/taskStore";
import { ESCROW_STATUSES, AGENT_CATEGORIES } from "@/lib/constants";
import { Input } from "@/components/ui/input";
import { Search, Filter } from "lucide-react";

export function TaskFilters() {
  const { statusFilter, setStatusFilter, categoryFilter, setCategoryFilter, searchQuery, setSearchQuery } = useTaskStore();

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-gray-950/60 border border-white/10 backdrop-blur-md mb-6">
      {/* Search Input */}
      <div className="relative w-full md:w-80">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400 pointer-events-none" />
        <Input
          type="text"
          placeholder="Search trustless tasks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9 h-10 text-xs rounded-xl bg-gray-900/80 border-white/10 focus-visible:border-purple-500"
        />
      </div>

      {/* Status & Category Pills */}
      <div className="flex flex-wrap items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-none">
        <div className="flex items-center gap-1.5 bg-gray-900/80 p-1 rounded-xl border border-white/10">
          <button
            onClick={() => setStatusFilter("ALL")}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              statusFilter === "ALL" ? "bg-purple-600 text-white shadow-sm" : "text-gray-400 hover:text-white"
            }`}
          >
            All Statuses
          </button>
          {ESCROW_STATUSES.slice(1).map((s) => (
            <button
              key={s.value}
              onClick={() => setStatusFilter(s.value)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                statusFilter === s.value ? "bg-purple-600 text-white shadow-sm" : "text-gray-400 hover:text-white"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
