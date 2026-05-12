import React from "react";
import { ActionCard } from "@/shared/ui/card";
import { TextArea } from "@/shared/ui/typography/TextArea";
import type { HomeQuickAction } from "./types";

interface HomeQuickActionsSectionProps {
  actions: HomeQuickAction[];
  onAction: (href: string) => void;
}

export function HomeQuickActionsSection({ actions, onAction }: HomeQuickActionsSectionProps) {
  return (
    <div className="space-y-3">
      <TextArea variant="subtitle">دسترسی سریع</TextArea>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => (
          <ActionCard
            key={action.id}
            icon={<div className={`rounded-xl p-2 ${action.color}`}>{action.icon}</div>}
            title={action.title}
            description={action.description}
            actionLabel="شروع"
            onAction={() => onAction(action.href)}
            highlighted={action.id === "visit"}
          />
        ))}
      </div>
    </div>
  );
}
