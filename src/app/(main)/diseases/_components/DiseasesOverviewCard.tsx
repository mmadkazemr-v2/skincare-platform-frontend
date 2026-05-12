import React from "react";
import { Card } from "@/shared/ui/card/Card";
import { TextArea } from "@/shared/ui/typography/TextArea";

interface DiseasesOverviewCardProps {
  diseasesCount: number;
  categoryCount: number;
  symptomCount: number;
}

export function DiseasesOverviewCard({ diseasesCount, categoryCount, symptomCount }: DiseasesOverviewCardProps) {
  return (
    <Card className="overflow-hidden rounded-card border border-neutral-200 bg-primary-50 shadow-soft">
      <div className="space-y-1 border-b border-neutral-200 px-4 py-4">
        <TextArea variant="h2" className="text-primary-900">
          بیماری‌های پوستی
        </TextArea>
        <TextArea variant="body2" className="text-neutral-700">
          مرجع حرفه‌ای برای مرور علائم، شدت و دسته‌بندی بیماری‌ها
        </TextArea>
      </div>

      <div className="grid grid-cols-3 divide-x divide-x-reverse divide-neutral-200 bg-white">
        {[
          { label: "بیماری", value: diseasesCount },
          { label: "دسته‌بندی", value: categoryCount },
          { label: "علامت", value: symptomCount },
        ].map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-1 py-3">
            <span className="text-h3 font-semibold text-primary-600">{stat.value}</span>
            <span className="text-caption text-neutral-500">{stat.label}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
