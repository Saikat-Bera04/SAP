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
          "inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider transition-colors focus:outline-none select-none border",
          variant === "default" && "bg-white/10 text-white border-white/20 backdrop-blur-md",
          variant === "liquid" && "bg-white/[0.08] text-white border-white/25 backdrop-blur-md shadow-sm",
          variant === "purple" && "bg-purple-500/10 text-purple-300 border-purple-500/30 backdrop-blur-md font-bold",
          variant === "blue" && "bg-blue-500/10 text-blue-300 border-blue-500/30 backdrop-blur-md",
          variant === "cyan" && "bg-cyan-500/10 text-cyan-300 border-cyan-500/30 backdrop-blur-md",
          variant === "green" && "bg-green-500/10 text-green-300 border-green-500/30 backdrop-blur-md font-semibold",
          variant === "amber" && "bg-amber-500/10 text-amber-300 border-amber-500/30 backdrop-blur-md font-bold",
          variant === "red" && "bg-red-500/10 text-red-300 border-red-500/30 backdrop-blur-md font-bold",
          variant === "outline" && "text-gray-300 border-white/20 bg-transparent backdrop-blur-sm",
          className
        )}
        {...props}
      />
    );
  }
);
Badge.displayName = "Badge";
