import React from "react";
import { Card } from "@/shared/ui/card/Card";
import { TextArea } from "@/shared/ui/typography/TextArea";

interface DiseaseListCardProps {
  title: string;
  items: string[];
  marker: string;
  markerClassName: string;
}

export function DiseaseListCard({ title, items, marker, markerClassName }: DiseaseListCardProps) {
  if (!items.length) return null;

  return (
    <Card>
      <div className="space-y-3 p-6">
        <TextArea variant="subtitle" className="text-primary-900">
          {title}
        </TextArea>
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item} className="flex gap-2">
              <span className={`mt-1 ${markerClassName}`}>{marker}</span>
              <TextArea variant="body" className="text-neutral-800">
                {item}
              </TextArea>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
