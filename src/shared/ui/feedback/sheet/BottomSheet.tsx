"use client";

import React, { useEffect } from "react";
import { cn } from "@/shared/utils/cn";

export interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  className?: string;
  closeOnOverlay?: boolean;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  open,
  onClose,
  title,
  children,
  className,
  closeOnOverlay = true,
}) => {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true">
      <button
        type="button"
        aria-label="Close sheet"
        onClick={closeOnOverlay ? onClose : undefined}
        className="absolute inset-0 h-full w-full bg-black/45"
      />

      <div className="fixed inset-x-0 bottom-0 flex justify-center p-2">
        <div
          className={cn(
            "max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-t-[20px] bg-white p-4 shadow-[0_20px_40px_rgba(0,0,0,0.15)]",
            className
          )}
        >
          <div className="mb-4 flex justify-center">
            <span className="h-1 w-9 rounded-full bg-neutral-300" />
          </div>

          {title && <h3 className="mb-3 text-h3 text-neutral-900">{title}</h3>}

          {children}
        </div>
      </div>
    </div>
  );
};
