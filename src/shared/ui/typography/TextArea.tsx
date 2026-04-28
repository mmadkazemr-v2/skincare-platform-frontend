import React from "react";
import { cn } from "@/shared/utils/cn";

export function TextArea({
  children,
  variant = "body",
  className,
}: {
  children: React.ReactNode;
  variant?: "h1" | "h2" | "h3" | "title" | "subtitle" | "body" | "body2" | "small" | "caption";
  className?: string;
}) {
  const styles = {
    h1: "text-h1 text-neutral-900",
    h2: "text-h2 text-neutral-800",
    h3: "text-h3 text-neutral-800",
    title: "text-h1 text-neutral-900",
    subtitle: "text-h3 text-neutral-800",
    body: "text-body1 text-neutral-800",
    body2: "text-body2 text-neutral-800",
    caption: "text-caption text-neutral-600",
    small: "text-caption text-neutral-600",
  };

  return <p className={cn(styles[variant], className)}>{children}</p>;
}
