import React from "react";
import { Card } from "./Card";
import { CardContent, CardFooter, CardHeader } from "./CardSections";
import { Badge } from "@/shared/ui/badge";
import { Progress } from "@/shared/ui/progress";
import { Button } from "@/shared/ui/button/Button";

interface AnalysisResultCardProps {
  title?: string;
  date: string;
  progress: number;
  issues: string[];
  severity: "success" | "warning" | "danger";
  beforeImage?: string;
  afterImage?: string;
  image?: string;
  onViewDetails?: () => void;
}

export const AnalysisResultCard: React.FC<AnalysisResultCardProps> = ({
  title = "نتیجه تحلیل پوست",
  date,
  progress,
  issues,
  severity,
  beforeImage,
  afterImage,
  image,
  onViewDetails,
}) => {
  const statusText = {
    success: "پایدار",
    warning: "نیاز به پیگیری",
    danger: "حساس",
  };

  return (
    <Card className="space-y-3" padding="md" gap="md">
      <CardHeader>
        <h3 className="text-body1 font-medium text-neutral-900">{title}</h3>
        <p className="text-caption text-neutral-600">{date}</p>
      </CardHeader>

      {image ? (
        <img src={image} alt={title} className="h-40 w-full rounded-card object-cover" />
      ) : (
        <div className="grid grid-cols-2 gap-1">
          <img
            src={beforeImage || "https://placehold.co/320x220?text=Before"}
            alt="before"
            className="h-32 w-full rounded-card object-cover"
          />
          <img
            src={afterImage || "https://placehold.co/320x220?text=After"}
            alt="after"
            className="h-32 w-full rounded-card object-cover"
          />
        </div>
      )}

      <CardContent>
        <div className="flex items-center justify-between gap-2">
          <Badge variant={severity} size="sm">
            {statusText[severity]}
          </Badge>
          <p className="text-body2 font-medium text-primary-600">{progress}% پیشرفت</p>
        </div>

        <Progress value={progress} max={100} variant={severity === "danger" ? "danger" : severity} />

        <ul className="space-y-1">
          {issues.map((issue) => (
            <li key={issue} className="flex items-start gap-2 text-body2 text-neutral-700">
              <span className="mt-1 text-primary-600">•</span>
              <span>{issue}</span>
            </li>
          ))}
        </ul>
      </CardContent>

      {onViewDetails && (
        <CardFooter>
          <Button variant="text" onClick={onViewDetails}>
            مشاهده جزئیات
          </Button>
        </CardFooter>
      )}
    </Card>
  );
};
