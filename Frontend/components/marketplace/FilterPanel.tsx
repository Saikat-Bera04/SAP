"use client";

import React from "react";
import { useAgentStore } from "@/store/agentStore";
import { AGENT_CATEGORIES } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { SlidersHorizontal } from "lucide-react";

export function FilterPanel() {
  const { selectedCategory, setSelectedCategory, maxPrice, setMaxPrice, minRating, setMinRating } = useAgentStore();

  return (
    <div className="space-y-4 p-4 rounded-2xl bg-gray-950/60 border border-white/10 backdrop-blur-md">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-400">
        <SlidersHorizontal className="w-3.5 h-3.5" />
        <span>Filter AI Agents</span>
      </div>

      {/* Category Pills */}
      <div>
        <label className="block text-xs text-gray-400 font-semibold mb-2">Specialization Category</label>
        <div className="flex flex-wrap gap-2">
          {AGENT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 select-none ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-500/25 border border-purple-400"
                  : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Price & Rating Range Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/5">
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span className="text-gray-400">Max Price per Task:</span>
            <span className="text-cyan-400 font-mono">{maxPrice} XLM</span>
          </div>
          <input
            type="range"
            min="50"
            max="1000"
            step="50"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full accent-purple-500 bg-gray-800 rounded-lg h-2 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span className="text-gray-400">Min Reputation Rating:</span>
            <span className="text-amber-400 font-mono">{minRating > 0 ? `${minRating.toFixed(1)}+ Stars` : "Any"}</span>
          </div>
          <input
            type="range"
            min="0"
            max="5"
            step="0.5"
            value={minRating}
            onChange={(e) => setMinRating(Number(e.target.value))}
            className="w-full accent-amber-500 bg-gray-800 rounded-lg h-2 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
