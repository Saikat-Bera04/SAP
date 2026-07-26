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
          "flex h-12 w-full rounded-none px-4 py-3 text-base text-[#FAFAFA] placeholder:text-[#737373] transition-colors duration-150 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 shadow-none",
          variant === "default" && "bg-[#1A1A1A] border border-[#262626] focus-visible:border-[#FF3D00]",
          variant === "liquid" && "bg-[#0F0F0F] border border-[#262626] focus-visible:border-[#FF3D00]",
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
          "flex min-h-[100px] w-full rounded-none px-4 py-3 text-base text-[#FAFAFA] placeholder:text-[#737373] transition-colors duration-150 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 resize-y shadow-none",
          variant === "default" && "bg-[#1A1A1A] border border-[#262626] focus-visible:border-[#FF3D00]",
          variant === "liquid" && "bg-[#0F0F0F] border border-[#262626] focus-visible:border-[#FF3D00]",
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
          "flex h-12 w-full rounded-none px-4 py-3 text-base text-[#FAFAFA] bg-[#1A1A1A] transition-colors duration-150 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 shadow-none",
          variant === "default" && "border border-[#262626] focus-visible:border-[#FF3D00]",
          variant === "liquid" && "bg-[#0F0F0F] border border-[#262626] focus-visible:border-[#FF3D00]",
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
