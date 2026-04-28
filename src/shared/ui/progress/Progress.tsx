"use client";

import React from "react";
import { cn } from "@/shared/utils/cn";

interface ProgressProps {
  value: number;
  max?: number;
  className?: string;
  showLabel?: boolean;
  variant?: "default" | "success" | "warning" | "danger";
}

export const Progress: React.FC<ProgressProps> = ({
  value,
  max = 100,
  className,
  showLabel = false,
  variant = "default",
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  const variantColors = {
    default: "bg-primary-600",
    success: "bg-success",
    warning: "bg-warning",
    danger: "bg-error",
  };

  return (
    <div className={cn("w-full", className)}>
      <div className="h-2.5 overflow-hidden rounded-full bg-neutral-200">
        <div
          className={cn(
            "h-full transition-all duration-500",
            variantColors[variant]
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <div className="mt-1 text-right text-caption text-neutral-600">
          {Math.round(percentage)}%
        </div>
      )}
    </div>
  );
};
