import { cn } from "@/shared/utils/cn";

export const fieldBaseClasses = (hasError?: boolean, disabled?: boolean) =>
  cn(
    "h-11 w-full rounded-button border bg-white px-3 text-body2 font-normal text-neutral-900 outline-none transition-all",
    "placeholder:text-neutral-600/70",
    "hover:border-neutral-300",
    "focus:border-primary-500 focus:ring-2 focus:ring-primary-200",
    hasError && "border-error-600 focus:border-error-600 focus:ring-error-600/25",
    disabled && "cursor-not-allowed border-neutral-200 bg-neutral-100 text-neutral-600 shadow-none"
  );

export const helperTextClasses = "text-caption text-neutral-600";
export const errorTextClasses = "text-caption text-error-600";
export const labelClasses = "text-body2 font-medium text-neutral-800";
