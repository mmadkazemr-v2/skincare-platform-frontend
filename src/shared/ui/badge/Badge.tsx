"use client";

import React from "react";
import {cn} from "@/shared/utils/cn";

interface BadgeProps {
    children: React.ReactNode;
    variant?: "neutral" | "success" | "warning" | "error" | "info";
    size?: "sm" | "md";
    className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
                                                children,
                                                variant = "neutral",
                                                size = "md",
                                                className,
                                            }) => {
    const variantStyles = {
        neutral: "border border-neutral-200 bg-neutral-100 text-neutral-700",
        success: "border border-success-200 bg-success-50 text-success-700",
        warning: "border border-warning-200 bg-warning-50 text-warning-800",
        error: "border border-error-200 bg-error-50 text-error-700",
        info: "border border-blue-200 bg-blue-50 text-blue-700",
    } as const;

    const sizeStyles = {
        sm: "px-2.5 py-0.5 text-[11px]",
        md: "px-3 py-1 text-xs",
    } as const;

    return (
        <span
            className={cn(
                "inline-flex items-center rounded-full font-medium tracking-tight",
                variantStyles[variant],
                sizeStyles[size],
                className
            )}
        >
      {children}
    </span>
    );
};
