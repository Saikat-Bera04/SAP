import * as React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "liquid" | "glow-purple" | "glow-cyan" | "glow-green";
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "default", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-2xl transition-all duration-150 shadow-none",
          variant === "default" && "border border-white/10 bg-white/[0.03] backdrop-blur-xl hover:bg-white/[0.06] hover:border-white/25 shadow-lg transition-all duration-300",
          variant === "liquid" && "border border-white/15 bg-white/[0.05] backdrop-blur-2xl hover:bg-white/[0.1] hover:border-white/35 shadow-xl shadow-black/40 transition-all duration-300",
          variant === "glow-purple" && "border-2 border-purple-500/50 bg-white/[0.04] backdrop-blur-xl hover:border-purple-500 hover:bg-purple-500/10 shadow-lg shadow-purple-500/10 transition-all duration-300",
          variant === "glow-cyan" && "border border-cyan-400/40 bg-white/[0.04] backdrop-blur-xl hover:border-cyan-400 hover:bg-cyan-500/10 shadow-lg shadow-cyan-500/10 transition-all duration-300",
          variant === "glow-green" && "border border-green-400/40 bg-white/[0.04] backdrop-blur-xl hover:border-green-400 hover:bg-green-500/10 shadow-lg shadow-green-500/10 transition-all duration-300",
          className
        )}
        {...props}
      />
    );
  }
);
Card.displayName = "Card";

export const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col space-y-1.5 p-6 pb-3", className)} {...props} />
  )
);
CardHeader.displayName = "CardHeader";

export const CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3 ref={ref} className={cn("text-lg font-bold leading-none tracking-tight text-[#FAFAFA]", className)} {...props} />
  )
);
CardTitle.displayName = "CardTitle";

export const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn("text-sm text-[#737373]", className)} {...props} />
  )
);
CardDescription.displayName = "CardDescription";

export const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
  )
);
CardContent.displayName = "CardContent";

export const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-center p-6 pt-0", className)} {...props} />
  )
);
CardFooter.displayName = "CardFooter";
