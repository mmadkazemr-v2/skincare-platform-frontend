"use client";

import React from "react";
import { cn } from "@/shared/utils/cn";

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  description?: string;
  error?: string;
  containerClassName?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  id,
  label,
  description,
  error,
  className,
  containerClassName,
  required,
  disabled,
  ...props
}) => {
  return (
    <div className={cn("flex flex-col gap-1", containerClassName)}>
      <label
        htmlFor={id}
        className={cn(
          "flex cursor-pointer items-start gap-3 rounded-md border border-transparent p-1",
          disabled && "cursor-not-allowed opacity-60"
        )}
      >
        <input
          id={id}
          type="checkbox"
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          className={cn(
            "mt-0.5 h-5 w-5 rounded-[6px] border-neutral-300 text-primary-600",
            "focus:ring-2 focus:ring-primary-200",
            className
          )}
          {...props}
        />
        <span>
          <span className="text-body2 font-medium text-neutral-900">{label}</span>
          {description && <span className="mt-0.5 block text-caption text-neutral-600">{description}</span>}
        </span>
      </label>

      {error && (
        <p className="text-caption text-error-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
