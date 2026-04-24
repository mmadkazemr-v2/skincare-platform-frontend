"use client";

import React from "react";
import {cn} from "@/src/shared/utils/cn";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input: React.FC<InputProps> = ({ className, ...props }) => {
    return (
        <input
            className={cn(
                "w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none",
                "focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all",
                className
            )}
            {...props}
        />
    );
};
