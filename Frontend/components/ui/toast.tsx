"use client";

import React from "react";
import { useUIStore } from "@/store/uiStore";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function ToastContainer() {
  const { toasts, removeToast } = useUIStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={cn(
            "pointer-events-auto flex items-start gap-3 p-4 rounded-xl border backdrop-blur-xl shadow-2xl transition-all duration-300 animate-in slide-in-from-right-5 fade-in-0",
            t.type === "success" && "bg-gray-900/95 border-green-500/50 text-white shadow-green-500/10",
            t.type === "error" && "bg-gray-900/95 border-red-500/50 text-white shadow-red-500/10",
            t.type === "info" && "bg-gray-900/95 border-cyan-500/50 text-white shadow-cyan-500/10",
            (!t.type || t.type === "default") && "bg-gray-900/95 border-purple-500/50 text-white shadow-purple-500/10"
          )}
        >
          {t.type === "success" && <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />}
          {t.type === "error" && <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />}
          {t.type === "info" && <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />}
          {(!t.type || t.type === "default") && <CheckCircle2 className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />}

          <div className="flex-1">
            <h4 className="text-sm font-semibold text-white">{t.title}</h4>
            {t.description && <p className="text-xs text-gray-300 mt-1">{t.description}</p>}
          </div>

          <button
            onClick={() => removeToast(t.id)}
            className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
