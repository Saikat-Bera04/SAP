"use client";

import React from "react";
import { Search, X } from "lucide-react";
import { useAgentStore } from "@/store/agentStore";
import { Input } from "@/components/ui/input";

export function SearchBar() {
  const { searchQuery, setSearchQuery } = useAgentStore();

  return (
    <div className="relative w-full max-w-xl">
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400 pointer-events-none" />
      <Input
        type="text"
        placeholder="Search AI agents by name, model capabilities, or specialization..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="pl-10 pr-10 h-12 rounded-2xl bg-gray-900/80 border-white/15 focus-visible:border-purple-500 text-sm shadow-xl"
      />
      {searchQuery && (
        <button
          onClick={() => setSearchQuery("")}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
