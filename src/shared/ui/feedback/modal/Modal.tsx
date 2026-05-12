"use client";

import React, {useEffect} from "react";
import {cn} from "@/shared/utils/cn";

export interface ModalProps {
    open?: boolean;
    isOpen?: boolean;
    onClose: () => void;
    title?: string;
    description?: string;
    children: React.ReactNode;
    size?: "sm" | "md" | "lg" | "xl";
    closeOnOverlay?: boolean;
    className?: string;
    panelClassName?: string;
    showCloseButton?: boolean;
}

export const Modal: React.FC<ModalProps> = ({
                                                open,
                                                isOpen,
                                                onClose,
                                                title,
                                                description,
                                                children,
                                                size = "md",
                                                closeOnOverlay = true,
                                                className,
                                                panelClassName,
                                                showCloseButton = true,
                                            }) => {
    const visible = open ?? isOpen ?? false;

    useEffect(() => {
        if (!visible) return;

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
    }, [visible, onClose]);

    if (!visible) return null;

    const sizeStyles = {
        sm: "max-w-[360px]",
        md: "max-w-[480px]",
        lg: "max-w-[640px]",
        xl: "max-w-[760px]",
    };

    return (
        <div className={cn("fixed inset-0 z-[80]", className)} role="dialog" aria-modal="true">
            <button
                type="button"
                aria-label="Close modal"
                className="absolute inset-0 h-full w-full cursor-default bg-black/45"
                onClick={closeOnOverlay ? onClose : undefined}
            />

            <div className="fixed inset-0 flex items-center justify-center p-4">
                <div
                    className={cn(
                        // تغییر کلیدی: overflow-hidden و فلکس عمودی
                        "relative flex max-h-[90vh] w-[90%] flex-col overflow-hidden rounded-[16px] bg-white p-6 shadow-[0_20px_40px_rgba(0,0,0,0.15)]",
                        sizeStyles[size],
                        panelClassName
                    )}
                >
                    {(title || description || showCloseButton) && (
                        <div className="mb-4 flex items-start justify-between gap-3">
                            <div className="space-y-1">
                                {title && <h2 className="text-h3 text-neutral-900">{title}</h2>}
                                {description && <p className="text-body2 text-neutral-600">{description}</p>}
                            </div>

                            {showCloseButton && (
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="rounded-full p-2 text-neutral-600 transition-colors hover:bg-neutral-100"
                                    aria-label="Close"
                                >
                                    x
                                </button>
                            )}
                        </div>
                    )}

                    {/* محتوای قابل اسکرول */}
                    <div className="min-h-0 flex-1 overflow-y-auto pr-1">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
};
