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
          "inline-flex items-center px-2.5 py-1 rounded-none text-[11px] font-mono uppercase tracking-wider transition-colors focus:outline-none select-none border",
          variant === "default" && "bg-[#1A1A1A] text-[#FAFAFA] border-[#262626]",
          variant === "liquid" && "bg-[#0F0F0F] text-[#FAFAFA] border-[#262626]",
          variant === "purple" && "bg-transparent text-[#FF3D00] border-[#FF3D00] font-bold",
          variant === "blue" && "bg-[#1A1A1A] text-[#FAFAFA] border-[#262626]",
          variant === "cyan" && "bg-[#1A1A1A] text-[#FAFAFA] border-[#262626]",
          variant === "green" && "bg-transparent text-[#FAFAFA] border-[#737373]",
          variant === "amber" && "bg-transparent text-[#FF3D00] border-[#FF3D00] font-bold",
          variant === "red" && "bg-transparent text-[#FF3D00] border-[#FF3D00] font-bold",
          variant === "outline" && "text-[#737373] border-[#262626] bg-transparent",
          className
        )}
        {...props}
      />
    );
  }
);
Badge.displayName = "Badge";
