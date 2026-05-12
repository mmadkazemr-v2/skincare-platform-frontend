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

    confirmButtonClassName?: string;
    cancelButtonClassName?: string;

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
            <div className="mt-4 border-t border-neutral-100 pt-3">
                <div className="flex flex-col gap-2 sm:flex-row-reverse sm:items-center sm:justify-start sm:gap-3">
                    <Button
                        variant={destructive ? "destructive" : "primary"}
                        onClick={onConfirm}
                        className={`w-full sm:w-auto min-w-[112px] ${confirmButtonClassName ?? ""}`}
                        {...confirmButtonProps}
                    >
                        {confirmLabel}
                    </Button>

                    <Button
                        variant="secondary"
                        onClick={onClose}
                        className={`w-full sm:w-auto min-w-[112px] ${cancelButtonClassName ?? ""}`}
                        {...cancelButtonProps}
                    >
                        {cancelLabel}
                    </Button>
                </div>
            </div>
        </Modal>
    );
};
