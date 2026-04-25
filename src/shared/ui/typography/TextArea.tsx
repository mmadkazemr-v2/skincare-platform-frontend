import React from "react";
import { cn } from "@/shared/utils/cn";

export function TextArea({
  children,
  variant = "body",
  className,
}: {
  children: React.ReactNode;
  variant?: "title" | "subtitle" | "body" | "small";
  className?: string;
}) {
  const styles = {
    title: "text-xl font-semibold",
    subtitle: "text-lg font-medium text-gray-700",
    body: "text-base text-gray-800",
    small: "text-sm text-gray-600",
  };

  return <p className={cn(styles[variant], className)}>{children}</p>;
}
