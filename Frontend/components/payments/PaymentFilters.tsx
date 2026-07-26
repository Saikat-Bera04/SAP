"use client";

import React from "react";
import { PAYMENT_TYPES } from "@/lib/constants";
import { SlidersHorizontal } from "lucide-react";

interface PaymentFiltersProps {
  selectedType: string;
  onTypeChange: (type: string) => void;
}

export function PaymentFilters({ selectedType, onTypeChange }: PaymentFiltersProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-gray-950/60 border border-white/10 backdrop-blur-md mb-6">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-300">
        <SlidersHorizontal className="w-3.5 h-3.5 text-purple-400" />
        <span>Filter Transactions by Type</span>
      </div>

      <div className="flex flex-wrap gap-1.5 bg-gray-900/80 p-1 rounded-xl border border-white/10">
        <button
          onClick={() => onTypeChange("ALL")}
          className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
            selectedType === "ALL" ? "bg-purple-600 text-white shadow-sm" : "text-gray-400 hover:text-white"
          }`}
        >
          All Types
        </button>
        {PAYMENT_TYPES.map((t) => (
          <button
            key={t.value}
            onClick={() => onTypeChange(t.value)}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              selectedType === t.value ? "bg-purple-600 text-white shadow-sm" : "text-gray-400 hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}
