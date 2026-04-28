import React from "react";
import { Card } from "./Card";
import { Badge } from "@/shared/ui/badge";

interface ClientCardProps {
  name: string;
  age: number;
  skinType: string;
  status: string;
  avatar?: string;
  lastUpdate?: string;
  selected?: boolean;
  onClick?: () => void;
}

export const ClientCard: React.FC<ClientCardProps> = ({
  name,
  age,
  skinType,
  status,
  avatar,
  lastUpdate,
  selected,
  onClick,
}) => {
  return (
    <Card
      onClick={onClick}
      selected={selected}
      padding="md"
      className="flex min-h-[96px] items-center gap-4"
    >
      <div className="h-12 w-12 overflow-hidden rounded-full border border-primary-200 bg-primary-400 text-white">
        {avatar ? (
          <img src={avatar} alt={name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-body2 font-semibold text-white">
            {name.charAt(0)}
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1 space-y-1">
        <p className="text-body1 font-medium text-neutral-900">{name}</p>
        <p className="truncate text-body2 text-neutral-600">{age} ساله • {skinType}</p>
        {lastUpdate && <p className="text-caption text-neutral-600">آخرین بروزرسانی: {lastUpdate}</p>}
      </div>

      <Badge variant="info" size="sm">
        {status}
      </Badge>
    </Card>
  );
};
