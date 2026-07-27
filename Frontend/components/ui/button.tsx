"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "liquid" | "outline" | "ghost" | "purple" | "cyan" | "green";
  size?: "default" | "sm" | "lg" | "icon" | "pill";
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", isLoading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          "inline-flex items-center justify-center font-semibold uppercase tracking-wider transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3D00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A] disabled:pointer-events-none disabled:opacity-50 select-none active:translate-y-px rounded-full whitespace-nowrap",
          // Variants - editorial text with animated underlines or crisp inversion
          variant === "default" && "bg-transparent text-[#FF3D00] border-b-2 border-[#FF3D00] hover:bg-[#FF3D00]/10",
          variant === "liquid" && "border border-white/20 bg-white/[0.08] backdrop-blur-2xl text-white hover:bg-white/[0.16] hover:border-white/40 shadow-lg shadow-black/40 transition-all duration-300",
          variant === "outline" && "border border-white/15 bg-white/[0.04] backdrop-blur-xl text-white hover:bg-white/10 hover:border-white/35 shadow-md shadow-black/20 transition-all duration-300",
          variant === "ghost" && "bg-transparent text-[#737373] hover:text-[#FAFAFA] border-b border-transparent hover:border-[#737373]",
          variant === "purple" && "bg-transparent text-[#FF3D00] border-b-2 border-[#FF3D00] hover:bg-[#FF3D00]/10",
          variant === "cyan" && "border border-cyan-400/30 bg-cyan-500/10 backdrop-blur-2xl text-cyan-200 hover:bg-cyan-500/20 hover:border-cyan-400/60 shadow-lg shadow-cyan-500/10 transition-all duration-300",
          variant === "green" && "border border-green-400/30 bg-green-500/10 backdrop-blur-2xl text-green-200 hover:bg-green-500/20 hover:border-green-400/60 shadow-lg shadow-green-500/10 transition-all duration-300",
          // Sizes
          size === "default" && "h-11 px-6 py-3 text-xs",
          size === "sm" && "h-9 px-4 py-2 text-[11px]",
          size === "lg" && "h-14 px-8 py-4 text-sm",
          size === "icon" && "h-11 w-11 p-0 flex items-center justify-center",
          size === "pill" && "h-11 px-6 py-3 text-xs",
          className
        )}
        {...props}
      >
        {isLoading ? (
          <span className="inline-flex items-center gap-2">
            <svg className="animate-spin h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Processing...
          </span>
        ) : (
          children
        )}
      </button>
    );
  }
);
Button.displayName = "Button";
