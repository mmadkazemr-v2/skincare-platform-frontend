import React from "react";
import { Card } from "@/shared/ui/card";
import { TextArea } from "@/shared/ui/typography/TextArea";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button/Button";
import { Spinner } from "@/shared/ui/feedback/spinner";
import type { HomeDiseaseVM } from "@/modules/disease/ui/view-models/HomeDisease.vm";

interface HomeCommonDiseasesSectionProps {
  isLoading: boolean;
  visibleDiseases: HomeDiseaseVM[];
  totalFilteredCount: number;
  canViewAll: boolean;
  onViewAllDiseases: () => void;
  onDiseaseClick: (id: string) => void;
}

export function HomeCommonDiseasesSection({
  isLoading,
  visibleDiseases,
  totalFilteredCount,
  canViewAll,
  onViewAllDiseases,
  onDiseaseClick,
}: HomeCommonDiseasesSectionProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TextArea variant="subtitle">بیماری‌های شایع</TextArea>
          {!isLoading && (
            <Badge variant="neutral" size="sm">
              {visibleDiseases.length} مورد
            </Badge>
          )}
        </div>

        {!isLoading && canViewAll && (
          <Button
            variant="secondary"
            size="sm"
            className="h-8 rounded-lg border-primary-200 bg-primary-50 px-2.5 text-xs text-primary-700 hover:bg-primary-100"
            onClick={onViewAllDiseases}
          >
            نمایش همه
          </Button>
        )}
      </div>

      {isLoading ? (
        <Card>
          <div className="flex items-center justify-center gap-2 p-6 text-neutral-600">
            <Spinner size="sm" />
            <span>در حال بارگذاری...</span>
          </div>
        </Card>
      ) : (
        <div className="space-y-2">
          {visibleDiseases.map((disease, index) => (
            <Card
              key={disease.id}
              onClick={() => onDiseaseClick(disease.id)}
              className="group border border-neutral-100 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99]"
            >
              <div className="flex items-start gap-3 p-4">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-50 text-caption font-semibold text-primary-700">
                  {index + 1}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <TextArea variant="body" className="truncate">
                      {disease.title}
                    </TextArea>
                    <Badge variant={disease.severityVariant} size="sm">
                      {disease.severityLabel}
                    </Badge>
                  </div>

                  <div className="mt-1 flex items-center gap-2">
                    <span className="rounded-sm border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-[11px] text-neutral-600">
                      {disease.categoryLabel}
                    </span>
                    <TextArea variant="caption" className="text-neutral-500">
                      {disease.countDisplay}
                    </TextArea>
                  </div>

                  <TextArea variant="caption" className="text-neutral-500">
                    شیوع: {disease.prevalenceText}
                  </TextArea>
                </div>
              </div>
            </Card>
          ))}

          {!visibleDiseases.length && !totalFilteredCount && (
            <Card className="border border-neutral-200">
              <div className="p-6 text-center">
                <TextArea variant="body2" className="text-neutral-600">
                  بیماری متناسب با جستجو پیدا نشد.
                </TextArea>
              </div>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
