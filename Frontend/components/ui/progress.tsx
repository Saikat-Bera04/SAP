"use client";

import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cn } from "@/lib/utils";

export interface ProgressProps
  extends React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> {
  variant?: "default" | "purple" | "cyan" | "green" | "gradient";
}

export const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  ProgressProps
>(({ className, value, variant = "gradient", ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    className={cn(
      "relative h-2.5 w-full overflow-hidden rounded-full bg-gray-800/80 border border-white/10",
      className
    )}
    {...props}
  >
    <ProgressPrimitive.Indicator
      className={cn(
        "h-full w-full flex-1 transition-all duration-500 ease-out",
        variant === "default" && "bg-white",
        variant === "purple" && "bg-purple-500 shadow-sm shadow-purple-500/50",
        variant === "cyan" && "bg-cyan-500 shadow-sm shadow-cyan-500/50",
        variant === "green" && "bg-green-500 shadow-sm shadow-green-500/50",
        variant === "gradient" && "bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 shadow-md shadow-blue-500/30"
      )}
      style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
    />
  </ProgressPrimitive.Root>
));
Progress.displayName = ProgressPrimitive.Root.displayName;
