"use client";

import React from "react";
import {Modal} from "./Modal";
import {Button, ButtonProps} from "@/shared/ui/button/Button";

interface ConfirmationModalProps {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    description: string;
    confirmLabel?: string;
    cancelLabel?: string;
    destructive?: boolean;

    // جدید: سفارشی‌سازی کلاس‌ها
    confirmButtonClassName?: string;
    cancelButtonClassName?: string;

    // جدید: سفارشی‌سازی سایر props دکمه‌ها (قابل توسعه)
    confirmButtonProps?: Partial<ButtonProps>;
    cancelButtonProps?: Partial<ButtonProps>;
}


export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
                                                                        open,
                                                                        onClose,
                                                                        onConfirm,
                                                                        title,
                                                                        description,
                                                                        confirmLabel = "تایید",
                                                                        cancelLabel = "انصراف",
                                                                        destructive = false,
                                                                        confirmButtonClassName,
                                                                        cancelButtonClassName,
                                                                        confirmButtonProps = {},
                                                                        cancelButtonProps = {},
                                                                    }) => {
    return (
        <Modal open={open} onClose={onClose} title={title} description={description}>
            <div className="mt-2 flex justify-end gap-3">

                <Button
                    variant="secondary"
                    onClick={onClose}
                    className={cancelButtonClassName}
                    {...cancelButtonProps}
                >
                    {cancelLabel}
                </Button>

                <Button
                    variant={destructive ? "destructive" : "primary"}
                    onClick={onConfirm}
                    className={confirmButtonClassName}
                    {...confirmButtonProps}
                >
                    {confirmLabel}
                </Button>

            </div>
        </Modal>
    );
};
