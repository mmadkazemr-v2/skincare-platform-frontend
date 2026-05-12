import React from "react";
import { Card } from "@/shared/ui/card/Card";
import { TextArea } from "@/shared/ui/typography/TextArea";
import { Badge } from "@/shared/ui/badge";
import type { DiseaseDetailData } from "./types";
import { getSeverityVariant, severityLabel } from "./constants";

interface DiseaseHeroCardProps {
  disease: DiseaseDetailData;
}

export function DiseaseHeroCard({ disease }: DiseaseHeroCardProps) {
  return (
    <Card className="border border-primary-100 bg-primary-50 shadow-soft">
      <div className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <TextArea variant="title" className="text-primary-900">
              {disease.name}
            </TextArea>
            <TextArea variant="body" className="text-neutral-600">
              {disease.nameEn}
            </TextArea>
            <TextArea variant="caption" className="text-neutral-500">
              {disease.category} • شیوع: {disease.prevalence}
            </TextArea>
          </div>

          <Badge variant={getSeverityVariant(disease.severity)}>
            {severityLabel[disease.severity]}
          </Badge>
        </div>

        <TextArea variant="body" className="leading-relaxed text-primary-900/90">
          {disease.description}
        </TextArea>
      </div>
    </Card>
  );
}
