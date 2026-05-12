import React from "react";
import { Button } from "@/shared/ui/button/Button";

interface DiseaseFooterActionsProps {
  onConsultationClick: () => void;
  onVisitClick: () => void;
}

export function DiseaseFooterActions({ onConsultationClick, onVisitClick }: DiseaseFooterActionsProps) {
  return (
    <div className="flex gap-2">
      <Button fullWidth onClick={onConsultationClick}>
        درخواست مشاوره
      </Button>
      <Button variant="secondary" fullWidth onClick={onVisitClick}>
        شروع ویزیت این بیماری
      </Button>
    </div>
  );
}
