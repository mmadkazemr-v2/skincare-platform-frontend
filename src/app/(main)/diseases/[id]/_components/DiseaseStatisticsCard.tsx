import React from "react";
import { Card } from "@/shared/ui/card/Card";
import { TextArea } from "@/shared/ui/typography/TextArea";
import type { DiseaseDetailStatistics } from "./types";
import { statisticLabelMap } from "./constants";

interface DiseaseStatisticsCardProps {
  statistics: DiseaseDetailStatistics;
}

export function DiseaseStatisticsCard({ statistics }: DiseaseStatisticsCardProps) {
  return (
    <Card>
      <div className="space-y-3 p-6">
        <TextArea variant="subtitle" className="text-primary-900">
          آمار و اطلاعات
        </TextArea>

        <div className="grid grid-cols-2 gap-3">
          {Object.entries(statistics).map(([key, value]) => (
            <div key={key} className="rounded-xl border border-primary-100 bg-primary-50 p-3">
              <TextArea variant="caption" className="text-primary-700">
                {statisticLabelMap[key] || key}
              </TextArea>
              <TextArea variant="body" className="text-neutral-800">
                {value}
              </TextArea>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
