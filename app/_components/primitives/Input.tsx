"use client";

import { cn } from "@/app/lib/utils";
import { forwardRef, useState } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const [focused, setFocused] = useState(false);
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="flex flex-col gap-2">
        {label && (
          <label
            htmlFor={inputId}
            className="text-body-sm font-[500] text-midnight-ink"
          >
            {label}
          </label>
        )}
        <div
          className={cn(
            "relative rounded-lg border transition-colors duration-150 bg-pure-white",
            error
              ? "border-red-400"
              : focused
                ? "border-midnight-ink"
                : "border-lavender-border hover:border-graphite"
          )}
        >
          <input
            ref={ref}
            id={inputId}
            onFocus={(e) => {
              setFocused(true);
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              props.onBlur?.(e);
            }}
            className={cn(
              "w-full bg-transparent px-4 py-3 text-body text-midnight-ink placeholder:text-smoke outline-none font-[400]",
              className
            )}
            {...props}
          />
        </div>
        {error && (
          <span className="text-caption font-[400] text-red-400">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
