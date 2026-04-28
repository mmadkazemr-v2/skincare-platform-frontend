import React from "react";
import { Card } from "./Card";
import { CardContent, CardHeader } from "./CardSections";
import { Progress } from "@/shared/ui/progress";

interface TreatmentHistoryCardProps {
  date: string;
  treatmentType: string;
  note: string;
  progress: number;
  beforeImage?: string;
  afterImage?: string;
  onClick?: () => void;
}

export const TreatmentHistoryCard: React.FC<TreatmentHistoryCardProps> = ({
  date,
  treatmentType,
  note,
  progress,
  beforeImage,
  afterImage,
  onClick,
}) => {
  return (
    <Card onClick={onClick} padding="md" gap="md" className="space-y-3">
      <CardHeader>
        <p className="text-body1 font-medium text-neutral-900">{treatmentType}</p>
        <p className="text-caption text-neutral-600">{date}</p>
      </CardHeader>

      <div className="grid grid-cols-2 gap-1">
        <img
          src={beforeImage || "https://placehold.co/220x160?text=Before"}
          alt="before"
          className="h-24 w-full rounded-md object-cover"
        />
        <img
          src={afterImage || "https://placehold.co/220x160?text=After"}
          alt="after"
          className="h-24 w-full rounded-md object-cover"
        />
      </div>

      <CardContent>
        <p className="text-body2 text-neutral-700">{note}</p>
        <div className="space-y-1">
          <p className="text-caption text-neutral-600">{progress}% پیشرفت</p>
          <Progress value={progress} max={100} variant="default" />
        </div>
      </CardContent>
    </Card>
  );
};
