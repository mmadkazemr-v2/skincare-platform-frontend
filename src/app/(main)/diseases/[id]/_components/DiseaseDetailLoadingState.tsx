import React from "react";
import { Card } from "@/shared/ui/card/Card";
import { Spinner } from "@/shared/ui/feedback/spinner";

export function DiseaseDetailLoadingState() {
  return (
    <Card className="mt-6">
      <div className="flex items-center justify-center gap-2 p-8 text-neutral-600">
        <Spinner size="sm" />
        <span>در حال بارگذاری اطلاعات بیماری...</span>
      </div>
    </Card>
  );
}
