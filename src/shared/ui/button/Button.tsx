"use client";

import React from "react";
import {cn} from "@/shared/utils/cn";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?:
        | "primary"
        | "secondary"
        | "text"
        | "destructive"
        | "iconFilled"
        | "iconOutline"
        | "iconGhost"
        | "danger"
        | "ghost"
        | "icon";
    size?: "sm" | "md" | "lg" | "icon";
    fullWidth?: boolean;
    isLoading?: boolean;
    loadingLabel?: string;
}

export const Button: React.FC<ButtonProps> = ({
                                                  children,
                                                  className,
                                                  variant = "primary",
                                                  size = "md",
                                                  fullWidth = false,
                                                  isLoading = false,
                                                  loadingLabel = "در حال بارگذاری",
                                                  disabled,
                                                  ...props
                                              }) => {
    const baseStyles =
        "relative inline-flex items-center justify-center gap-2 rounded-button text-body2 font-medium transition-all active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400/70 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-45 disabled:shadow-none";

    // --- 1) Normalize variants ---
    const normalizeVariant = (v: ButtonProps["variant"]) => {
        if (v === "danger") return "destructive";
        if (v === "ghost") return "iconGhost";
        if (v === "icon") return "iconFilled";
        return v;
    };

    const normalized = normalizeVariant(variant);

    const VARIANTS = {
        primary: "",
        secondary: "",
        text: "",
        destructive: "",
        iconFilled: "",
        iconOutline: "",
        iconGhost: "",
    } as const;

    type NormalizedVariant = keyof typeof VARIANTS;
    const safeVariant = normalized as NormalizedVariant;

    const variantStyles = {
        primary: "bg-primary-600 text-white shadow-soft hover:bg-primary-700 active:bg-primary-800",
        secondary:
            "border border-primary-500 bg-white text-primary-600 hover:bg-primary-50 active:bg-primary-200",
        text: "bg-transparent text-primary-600 hover:text-primary-700 active:text-primary-800",
        destructive:
            "bg-error-600 text-white shadow-soft hover:bg-error-700 active:bg-error-800",

        iconFilled:
            "rounded-full bg-primary-50 text-primary-600 hover:bg-primary-200 active:bg-primary-300",

        iconOutline:
            "rounded-full border border-primary-500 bg-white text-primary-600 hover:bg-primary-50 active:bg-primary-100",

        iconGhost:
            "rounded-full bg-transparent text-primary-600 hover:bg-primary-50 active:bg-primary-100",
    } as const;

    const sizeStyles = {
        sm: "h-10 px-3 py-2",
        md: "h-11 px-4 py-3",
        lg: "h-[52px] px-5 py-[14px]",
        icon: "h-10 w-10 p-[10px]",
    };

    const contentOpacity = isLoading ? "opacity-50" : "opacity-100";

    return (
        <button
            className={cn(
                baseStyles,
                variantStyles[safeVariant],
                safeVariant.startsWith("icon") ? sizeStyles.icon : sizeStyles[size],
                safeVariant === "text" && "h-auto p-0",
                fullWidth && "w-full",
                className
            )}
            aria-busy={isLoading}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading && (
                <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent"/>
        </span>
            )}

            <span className={cn("inline-flex items-center justify-center gap-2", contentOpacity)}>
        {children}
      </span>

            {isLoading && <span className="sr-only">{loadingLabel}</span>}
        </button>
    );
};
