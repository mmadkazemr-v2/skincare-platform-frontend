"use client";

import React from "react";
import { cn } from "@/shared/utils/cn";
import { FormField } from "./FormField";
import { fieldBaseClasses } from "./form-styles";

interface DateInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  helperText?: string;
  error?: string;
  containerClassName?: string;
  disallowFuture?: boolean;
}

export const DateInput: React.FC<DateInputProps> = ({
  id,
  label,
  helperText,
  error,
  className,
  containerClassName,
  required,
  disabled,
  disallowFuture = true,
  max,
  ...props
}) => {
  const describedBy = error ? `${id}-error` : helperText ? `${id}-helper` : undefined;
  const today = new Date().toISOString().slice(0, 10);

  return (
    <FormField
      id={id}
      label={label}
      helperText={helperText}
      error={error}
      required={required}
      className={containerClassName}
    >
      <input
        id={id}
        type="date"
        max={disallowFuture ? today : max}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={cn(fieldBaseClasses(Boolean(error), disabled), className)}
        {...props}
      />
    </FormField>
  );
};
