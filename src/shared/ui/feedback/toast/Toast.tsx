import React from "react";
import { cn } from "../../../utils/cn";

export interface ToastProps {
  message: string;
  type?: "success" | "error" | "info" | "warning";
  onClose?: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = "info", onClose }) => {
  const typeStyles = {
    success: "bg-success text-white",
    error: "bg-error text-white",
    info: "bg-info text-white",
    warning: "bg-warning text-neutral-900",
  };

  return (
    <div
      className={cn(
        "min-w-[300px] max-w-[500px] rounded-md px-4 py-3 shadow-soft",
        "flex items-center justify-between gap-3",
        typeStyles[type]
      )}
    >
      <span className="flex-1">{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="text-current opacity-70 transition-opacity hover:opacity-100"
          aria-label="Close"
        >
          x
        </button>
      )}
    </div>
  );
};
