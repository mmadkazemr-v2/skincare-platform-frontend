import React from "react";
import { Card } from "@/shared/ui/card/Card";
import { Spinner } from "@/shared/ui/feedback/spinner";

interface DiseasesQueryStateProps {
  state: "loading" | "error";
}

export function DiseasesQueryState({ state }: DiseasesQueryStateProps) {
  if (state === "loading") {
    return (
      <Card className="rounded-card border border-neutral-200 bg-white shadow-soft">
        <div className="flex items-center justify-center gap-2 p-8 text-neutral-600">
          <Spinner size="sm" />
          <span>در حال بارگذاری بیماری‌ها...</span>
        </div>
      </Card>
    );
  }

  return (
    <Card className="rounded-card border border-error-200 bg-error-50 shadow-soft">
      <div className="p-5 text-center text-error-700">خطا در دریافت اطلاعات بیماری‌ها</div>
    </Card>
  );
}
