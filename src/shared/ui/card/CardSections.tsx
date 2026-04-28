import React from "react";
import { cn } from "@/shared/utils/cn";

interface SectionProps {
  className?: string;
  children: React.ReactNode;
}

export const CardHeader: React.FC<SectionProps> = ({ className, children }) => {
  return <div className={cn("flex items-start justify-between gap-3", className)}>{children}</div>;
};

export const CardContent: React.FC<SectionProps> = ({ className, children }) => {
  return <div className={cn("space-y-3", className)}>{children}</div>;
};

export const CardFooter: React.FC<SectionProps> = ({ className, children }) => {
  return <div className={cn("mt-3 flex items-center justify-between gap-2", className)}>{children}</div>;
};
