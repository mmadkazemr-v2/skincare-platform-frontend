import React from "react";
import {cn} from "@/src/shared/utils/cn";

export const Card = ({
                         className,
                         children,
                     }: {
    className?: string;
    children: React.ReactNode;
}) => {
    return (
        <div
            className={cn(
                "rounded-lg border bg-white shadow-sm p-4",
                className
            )}
        >
            {children}
        </div>
    );
};
