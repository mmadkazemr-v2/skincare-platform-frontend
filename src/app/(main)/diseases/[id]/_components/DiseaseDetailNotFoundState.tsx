import React from "react";
import { Card } from "@/shared/ui/card/Card";
import { TextArea } from "@/shared/ui/typography/TextArea";
import { Button } from "@/shared/ui/button/Button";

interface DiseaseDetailNotFoundStateProps {
  onBack: () => void;
}

export function DiseaseDetailNotFoundState({ onBack }: DiseaseDetailNotFoundStateProps) {
  return (
    <div className="space-y-4 py-6">
      <Card className="border border-error-200 bg-error-50">
        <div className="space-y-3 p-6 text-center">
          <TextArea variant="subtitle" className="text-error-700">
            بیماری موردنظر پیدا نشد
          </TextArea>
          <Button variant="secondary" onClick={onBack}>
            بازگشت به لیست
          </Button>
        </div>
      </Card>
    </div>
  );
}
