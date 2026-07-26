import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: "default" | "liquid";
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, variant = "default", ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          "flex h-10 w-full rounded-lg px-3 py-2 text-sm text-white placeholder:text-gray-500 transition-all duration-200 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
          variant === "default" && "bg-gray-900/90 border border-white/10 focus-visible:border-purple-500 focus-visible:ring-1 focus-visible:ring-purple-500/50 shadow-inner",
          variant === "liquid" && "liquid-glass focus-visible:ring-1 focus-visible:ring-white/30",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  variant?: "default" | "liquid";
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, variant = "default", ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "flex min-h-[80px] w-full rounded-lg px-3 py-2 text-sm text-white placeholder:text-gray-500 transition-all duration-200 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 resize-y",
          variant === "default" && "bg-gray-900/90 border border-white/10 focus-visible:border-purple-500 focus-visible:ring-1 focus-visible:ring-purple-500/50 shadow-inner",
          variant === "liquid" && "liquid-glass focus-visible:ring-1 focus-visible:ring-white/30",
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  variant?: "default" | "liquid";
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, variant = "default", children, ...props }, ref) => {
    return (
      <select
        ref={ref}
        className={cn(
          "flex h-10 w-full rounded-lg px-3 py-2 text-sm text-white bg-gray-900 transition-all duration-200 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
          variant === "default" && "border border-white/10 focus-visible:border-purple-500 focus-visible:ring-1 focus-visible:ring-purple-500/50 shadow-inner",
          variant === "liquid" && "liquid-glass focus-visible:ring-1 focus-visible:ring-white/30 bg-gray-900",
          className
        )}
        {...props}
      >
        {children}
      </select>
    );
  }
);
Select.displayName = "Select";
