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
          "inline-flex items-center justify-center font-medium transition-all duration-300 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 select-none active:scale-[0.98]",
          // Variants
          variant === "default" && "bg-white text-black hover:bg-gray-200 shadow-md shadow-white/5",
          variant === "liquid" && "liquid-glass text-white hover:bg-white/[0.05] hover:shadow-white/10",
          variant === "outline" && "border border-white/20 bg-transparent text-white hover:bg-white/10 hover:border-white/40",
          variant === "ghost" && "bg-transparent text-white hover:bg-white/10",
          variant === "purple" && "bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-500 hover:to-indigo-500 shadow-lg shadow-purple-500/25 border border-purple-400/30",
          variant === "cyan" && "bg-gradient-to-r from-cyan-600 to-blue-600 text-white hover:from-cyan-500 hover:to-blue-500 shadow-lg shadow-cyan-500/25 border border-cyan-400/30",
          variant === "green" && "bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:from-green-500 hover:to-emerald-500 shadow-lg shadow-green-500/25 border border-green-400/30",
          // Sizes
          size === "default" && "h-10 px-4 py-2 rounded-lg text-sm",
          size === "sm" && "h-8 px-3 py-1.5 rounded-md text-xs",
          size === "lg" && "h-12 px-6 py-3 rounded-xl text-base",
          size === "icon" && "h-10 w-10 rounded-full p-0 flex items-center justify-center",
          size === "pill" && "px-6 py-2.5 rounded-full text-sm",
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
