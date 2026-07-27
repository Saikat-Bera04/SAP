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
          variant === "liquid" && "border border-[#262626] bg-[#0F0F0F] text-[#FAFAFA] hover:bg-[#FAFAFA] hover:text-[#0A0A0A]",
          variant === "outline" && "border border-[#262626] bg-transparent text-[#FAFAFA] hover:bg-[#FAFAFA] hover:text-[#0A0A0A]",
          variant === "ghost" && "bg-transparent text-[#737373] hover:text-[#FAFAFA] border-b border-transparent hover:border-[#737373]",
          variant === "purple" && "bg-transparent text-[#FF3D00] border-b-2 border-[#FF3D00] hover:bg-[#FF3D00]/10",
          variant === "cyan" && "bg-transparent text-[#FAFAFA] border border-[#262626] hover:bg-[#FAFAFA] hover:text-[#0A0A0A]",
          variant === "green" && "bg-[#1A1A1A] text-[#FAFAFA] border border-[#262626] hover:border-[#FF3D00]",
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
