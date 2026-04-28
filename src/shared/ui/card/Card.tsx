import React from "react";
import { cn } from "@/shared/utils/cn";

interface CardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onClick"> {
  variant?: "default" | "elevated" | "highlighted";
  padding?: "none" | "md";
  gap?: "none" | "sm" | "md";
  selected?: boolean;
  disabled?: boolean;
  interactive?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  className,
  children,
  variant = "default",
  padding = "none",
  gap = "none",
  selected = false,
  disabled = false,
  interactive,
  onClick,
  onKeyDown,
  ...props
}) => {
  const isInteractive = !disabled && (interactive ?? Boolean(onClick));

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (!onClick || disabled || event.defaultPrevented) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onClick();
    }
  };

  const variantStyles = {
    default: "bg-white",
    elevated: "bg-white shadow-md",
    highlighted: "bg-primary-50",
  };

  const paddingStyles = {
    none: "p-0",
    md: "p-4",
  };

  const gapStyles = {
    none: "",
    sm: "space-y-2",
    md: "space-y-3",
  };

  return (
    <div
      className={cn(
        "rounded-card border border-neutral-200 shadow-soft transition-all",
        variantStyles[variant],
        paddingStyles[padding],
        gapStyles[gap],
        isInteractive &&
          "cursor-pointer hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400/70",
        selected && "border-primary-500 ring-1 ring-primary-200",
        disabled && "pointer-events-none opacity-50 shadow-none",
        className
      )}
      onClick={disabled ? undefined : onClick}
      onKeyDown={handleKeyDown}
      role={isInteractive ? "button" : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      aria-disabled={disabled || undefined}
      {...props}
    >
      {children}
    </div>
  );
};
