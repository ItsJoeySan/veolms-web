"use client";

import { cn } from "@/app/lib/utils";
import { forwardRef } from "react";

type ButtonVariant = "filled" | "ghost" | "underline";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const variantStyles: Record<ButtonVariant, string> = {
  filled:
    "bg-electric-lime text-off-black-ink hover:brightness-95 border border-transparent",
  ghost:
    "bg-transparent text-off-black-ink hover:text-graphite border border-transparent",
  underline:
    "bg-transparent text-off-black-ink border-b border-off-black-ink hover:text-graphite hover:border-graphite rounded-none px-0",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "filled", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-otsono font-[500] text-body transition-all duration-150 ease-in-out cursor-pointer select-none",
          variant === "filled" && "rounded-[28px] px-6 py-4",
          variant === "ghost" && "rounded-[28px] px-4 py-2",
          variant === "underline" && "px-0 py-0.5",
          variantStyles[variant],
          props.disabled && "opacity-50 cursor-not-allowed pointer-events-none",
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
