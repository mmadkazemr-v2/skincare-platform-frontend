import React from "react";
import { Tabs } from "@/shared/ui/tabs";
import { TextArea } from "@/shared/ui/typography/TextArea";
import { cn } from "@/shared/utils/cn";
import { CATEGORY_META } from "./constants";
import { DiseaseCard } from "./DiseaseCard";
import type { DiseaseView } from "./types";

interface DiseasesTabsSectionProps {
  categoryTabs: string[];
  categoryOrder: string[];
  groupedDiseases: Record<string, DiseaseView[]>;
  onDiseasePress: (disease: DiseaseView) => void;
  onDiseaseEdit: (disease: DiseaseView) => void;
  onDiseaseDelete: (disease: DiseaseView) => void;
}

export function DiseasesTabsSection({
  categoryTabs,
  categoryOrder,
  groupedDiseases,
  onDiseasePress,
  onDiseaseEdit,
  onDiseaseDelete,
}: DiseasesTabsSectionProps) {
  const tabs = categoryTabs.map((category) => ({
    id: category,
    label: category,
    content:
      category === "همه" ? (
        <div className="space-y-5">
          {categoryOrder.map((cat) => {
            const items = groupedDiseases[cat];
            if (!items.length) return null;

            const meta = CATEGORY_META[cat] || {
              dot: "bg-neutral-400",
              badge: "bg-neutral-100 text-neutral-700",
            };

            return (
              <div key={cat} className="space-y-3">
                <div className="flex items-center gap-2 px-1">
                  <span className={cn("h-2.5 w-2.5 rounded-full", meta.dot)} />
                  <TextArea variant="caption" className="font-medium text-neutral-700">
                    {cat}
                  </TextArea>
                  <div className="h-px flex-1 bg-neutral-100" />
                  <span className={cn("rounded-sm px-2 py-0.5 text-caption", meta.badge)}>{items.length} بیماری</span>
                </div>

                <div className="space-y-3">
                  {items.map((disease) => (
                    <DiseaseCard
                      key={disease.id}
                      disease={disease}
                      onPress={() => onDiseasePress(disease)}
                      onEdit={() => onDiseaseEdit(disease)}
                      onDelete={() => onDiseaseDelete(disease)}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-3">
          {(groupedDiseases[category] || []).map((disease) => (
            <DiseaseCard
              key={disease.id}
              disease={disease}
              onPress={() => onDiseasePress(disease)}
              onEdit={() => onDiseaseEdit(disease)}
              onDelete={() => onDiseaseDelete(disease)}
            />
          ))}
        </div>
      ),
  }));

  return (
    <div className="rounded-card border border-neutral-200 bg-neutral-50 p-2 shadow-soft">
      <Tabs tabs={tabs} defaultTab="همه" />
    </div>
  );
}
