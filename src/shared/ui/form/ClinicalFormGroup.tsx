import React from "react";
import { cn } from "@/shared/utils/cn";

interface ClinicalFormGroupProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export const ClinicalFormGroup: React.FC<ClinicalFormGroupProps> = ({
  title,
  description,
  children,
  className,
}) => {
  return (
    <section className={cn("space-y-4 rounded-lg border border-neutral-200 bg-white p-4", className)}>
      <div className="space-y-1">
        <h3 className="text-h3 text-neutral-900">{title}</h3>
        {description && <p className="text-caption text-neutral-600">{description}</p>}
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  );
};
