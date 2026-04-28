import React from "react";
import { cn } from "@/shared/utils/cn";
import { errorTextClasses, helperTextClasses, labelClasses } from "./form-styles";

interface FormFieldProps {
  id?: string;
  label?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  id,
  label,
  helperText,
  error,
  required,
  children,
  className,
}) => {
  return (
    <div className={cn("flex w-full flex-col gap-1", className)}>
      {label && (
        <label htmlFor={id} className={labelClasses}>
          {label}
          {required && <span className="mr-1 text-error-600">*</span>}
        </label>
      )}

      {children}

      {error ? (
        <p id={id ? `${id}-error` : undefined} className={errorTextClasses} role="alert">
          {error}
        </p>
      ) : (
        helperText && (
          <p id={id ? `${id}-helper` : undefined} className={helperTextClasses}>
            {helperText}
          </p>
        )
      )}
    </div>
  );
};
