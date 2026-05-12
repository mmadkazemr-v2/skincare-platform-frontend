import React from "react";
import { Card } from "@/shared/ui/card/Card";
import { TextArea } from "@/shared/ui/typography/TextArea";

export function DiseaseWarningCard() {
  return (
    <Card className="border-warning-200 bg-warning-50">
      <div className="space-y-2 p-4">
        <TextArea variant="subtitle" className="text-warning-800">
          ⚠️ توجه
        </TextArea>
        <TextArea variant="body" className="text-warning-700">
          این اطلاعات جایگزین تشخیص پزشک نیست.
        </TextArea>
      </div>
    </Card>
  );
}
