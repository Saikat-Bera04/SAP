import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "liquid" | "purple" | "blue" | "cyan" | "green" | "amber" | "red" | "outline";
}

export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = "default", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold transition-colors focus:outline-none select-none",
          variant === "default" && "bg-white/10 text-white border border-white/20",
          variant === "liquid" && "liquid-glass text-white",
          variant === "purple" && "bg-purple-500/15 text-purple-300 border border-purple-500/30 shadow-sm shadow-purple-500/10",
          variant === "blue" && "bg-blue-500/15 text-blue-300 border border-blue-500/30 shadow-sm shadow-blue-500/10",
          variant === "cyan" && "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 shadow-sm shadow-cyan-500/10",
          variant === "green" && "bg-green-500/15 text-green-300 border border-green-500/30 shadow-sm shadow-green-500/10",
          variant === "amber" && "bg-amber-500/15 text-amber-300 border border-amber-500/30 shadow-sm shadow-amber-500/10",
          variant === "red" && "bg-red-500/15 text-red-300 border border-red-500/30 shadow-sm shadow-red-500/10",
          variant === "outline" && "text-gray-300 border border-gray-600 bg-transparent",
          className
        )}
        {...props}
      />
    );
  }
);
Badge.displayName = "Badge";
