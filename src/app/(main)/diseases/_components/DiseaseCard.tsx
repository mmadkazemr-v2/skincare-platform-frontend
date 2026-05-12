import React from "react";
import { Card } from "@/shared/ui/card/Card";
import { TextArea } from "@/shared/ui/typography/TextArea";
import { cn } from "@/shared/utils/cn";
import { SEVERITY_META } from "./constants";
import type { DiseaseView } from "./types";

interface DiseaseCardProps {
  disease: DiseaseView;
  onPress: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function DiseaseCard({ disease, onPress, onEdit, onDelete }: DiseaseCardProps) {
  const severity = SEVERITY_META[disease.severity];

  return (
    <Card
      onClick={onPress}
      className="overflow-hidden rounded-card border border-neutral-200 bg-white shadow-soft transition hover:shadow-md"
    >
      <div className={cn("h-1 w-full", severity.strip)} />
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex items-baseline gap-2">
              <TextArea variant="subtitle" className="truncate text-neutral-800">
                {disease.name}
              </TextArea>
              <TextArea variant="caption" className="shrink-0 text-neutral-500">
                {disease.nameEn}
              </TextArea>
            </div>

            <div className="flex items-center gap-2">
              <span className="rounded-sm border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-caption text-neutral-600">
                {disease.category}
              </span>
              <span className="text-neutral-300">•</span>
              <span className="text-caption text-neutral-500">شیوع: {disease.prevalence}</span>
            </div>
          </div>

          <span className={cn("rounded-sm px-2 py-0.5 text-caption", severity.chip)}>{severity.label}</span>
        </div>

        <TextArea variant="body2" className="text-neutral-600">
          {disease.description}
        </TextArea>

        <div className="flex flex-wrap gap-2">
          {disease.symptoms.slice(0, 3).map((symptom) => (
            <span
              key={symptom}
              className="rounded-sm border border-primary-200 bg-primary-50 px-2.5 py-1 text-caption text-primary-700"
            >
              {symptom}
            </span>
          ))}

          {disease.symptoms.length > 3 && (
            <span className="rounded-sm bg-neutral-100 px-2.5 py-1 text-caption text-neutral-600">
              +{disease.symptoms.length - 3} علامت دیگر
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 border-t border-neutral-100 pt-2">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onEdit();
            }}
            className="rounded-button border border-primary-200 bg-primary-50 py-2 text-caption font-medium text-primary-700 transition hover:bg-primary-100"
          >
            ویرایش
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onDelete();
            }}
            className="rounded-button border border-error-200 bg-error-50 py-2 text-caption font-medium text-error-700 transition hover:bg-error-100"
          >
            حذف
          </button>
        </div>
      </div>
    </Card>
  );
}
