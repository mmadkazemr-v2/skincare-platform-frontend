import React from "react";
import { Card } from "@/shared/ui/card/Card";
import { TextArea } from "@/shared/ui/typography/TextArea";
import type { DiseaseDetailTreatment } from "./types";

interface DiseaseTreatmentsCardProps {
  treatments: DiseaseDetailTreatment[];
}

export function DiseaseTreatmentsCard({ treatments }: DiseaseTreatmentsCardProps) {
  if (!treatments.length) return null;

  return (
    <Card>
      <div className="space-y-4 p-6">
        <TextArea variant="subtitle" className="text-primary-900">
          روش‌های درمان
        </TextArea>
        {treatments.map((treatment) => (
          <div key={treatment.type} className="space-y-2">
            <TextArea variant="body" className="font-medium text-primary-900">
              {treatment.type}
            </TextArea>
            <ul className="mr-4 space-y-1">
              {treatment.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1 text-success-600">✓</span>
                  <TextArea variant="body" className="text-neutral-800">
                    {item}
                  </TextArea>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Card>
  );
}
