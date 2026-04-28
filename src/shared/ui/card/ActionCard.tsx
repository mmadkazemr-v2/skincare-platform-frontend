import React from "react";
import { Card } from "./Card";
import { Button } from "@/shared/ui/button/Button";

interface ActionCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  actionLabel: string;
  onAction: () => void;
  highlighted?: boolean;
}

export const ActionCard: React.FC<ActionCardProps> = ({
  title,
  description,
  icon,
  actionLabel,
  onAction,
  highlighted = false,
}) => {
  return (
    <Card
      variant={highlighted ? "highlighted" : "default"}
      padding="md"
      className="space-y-3"
    >
      {icon && (
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary-600 shadow-soft">
          {icon}
        </div>
      )}

      <div className="space-y-1">
        <h3 className="text-body1 font-medium text-neutral-900">{title}</h3>
        <p className="text-body2 text-neutral-600">{description}</p>
      </div>

      <Button fullWidth onClick={onAction}>
        {actionLabel}
      </Button>
    </Card>
  );
};
