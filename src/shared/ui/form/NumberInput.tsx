"use client";

import React from "react";
import { cn } from "@/shared/utils/cn";
import { FormField } from "./FormField";

interface NumberInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  helperText?: string;
  error?: string;
  containerClassName?: string;
  value?: number | string;
  onValueChange?: (value: number | undefined) => void;
}

export const NumberInput: React.FC<NumberInputProps> = ({
  id,
  label,
  helperText,
  error,
  className,
  containerClassName,
  required,
  disabled,
  min,
  max,
  step = 1,
  value,
  onValueChange,
  onChange,
  ...props
}) => {
  const describedBy = error ? `${id}-error` : helperText ? `${id}-helper` : undefined;
  const parsedMin = typeof min === "number" ? min : Number(min);
  const parsedMax = typeof max === "number" ? max : Number(max);
  const parsedStep = typeof step === "number" ? step : Number(step);

  const clamp = (nextValue: number) => {
    const minValue = Number.isFinite(parsedMin) ? parsedMin : undefined;
    const maxValue = Number.isFinite(parsedMax) ? parsedMax : undefined;

    if (typeof minValue === "number" && nextValue < minValue) return minValue;
    if (typeof maxValue === "number" && nextValue > maxValue) return maxValue;
    return nextValue;
  };

  const emitChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(event);
    if (!onValueChange) return;

    const nextValue = event.target.value;
    if (nextValue.trim() === "") {
      onValueChange(undefined);
      return;
    }

    const asNumber = Number(nextValue);
    if (!Number.isNaN(asNumber)) onValueChange(clamp(asNumber));
  };

  const increase = () => {
    if (disabled) return;
    const safeStep = Number.isFinite(parsedStep) ? parsedStep : 1;
    const numericValue = Number(value);
    const current = Number.isFinite(numericValue) ? numericValue : Number.isFinite(parsedMin) ? parsedMin : 0;
    onValueChange?.(clamp(current + safeStep));
  };

  const decrease = () => {
    if (disabled) return;
    const safeStep = Number.isFinite(parsedStep) ? parsedStep : 1;
    const numericValue = Number(value);
    const current = Number.isFinite(numericValue) ? numericValue : Number.isFinite(parsedMin) ? parsedMin : 0;
    onValueChange?.(clamp(current - safeStep));
  };

  return (
    <FormField
      id={id}
      label={label}
      helperText={helperText}
      error={error}
      required={required}
      className={containerClassName}
    >
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={increase}
          disabled={disabled}
          className="h-11 w-11 rounded-button border border-neutral-200 bg-white text-lg font-semibold text-neutral-800 transition-colors hover:bg-primary-50 disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-600"
          aria-label="افزایش مقدار"
        >
          +
        </button>

        <input
          id={id}
          type="number"
          inputMode="decimal"
          value={value ?? ""}
          onChange={emitChange}
          min={min}
          max={max}
          step={step}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={cn(
            "h-11 w-full rounded-button border border-neutral-200 bg-white px-3 text-body2 text-neutral-900 outline-none transition-all placeholder:text-neutral-600/70",
            "[appearance:textfield] hover:border-neutral-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200",
            "[&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
            error && "border-error-600 focus:border-error-600 focus:ring-error-600/25",
            disabled && "cursor-not-allowed border-neutral-200 bg-neutral-100 text-neutral-600 shadow-none",
            className
          )}
          {...props}
        />

        <button
          type="button"
          onClick={decrease}
          disabled={disabled}
          className="h-11 w-11 rounded-button border border-neutral-200 bg-white text-lg font-semibold text-neutral-800 transition-colors hover:bg-primary-50 disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-600"
          aria-label="کاهش مقدار"
        >
          -
        </button>
      </div>
    </FormField>
  );
};
