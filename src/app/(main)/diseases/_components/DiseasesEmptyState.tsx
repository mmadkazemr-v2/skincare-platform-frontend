import React from "react";
import { Card } from "@/shared/ui/card/Card";
import { TextArea } from "@/shared/ui/typography/TextArea";
import { SearchIcon } from "@/shared/ui/icons";

export function DiseasesEmptyState() {
  return (
    <Card className="rounded-card border border-neutral-200 bg-white shadow-soft">
      <div className="space-y-2 p-8 text-center">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 text-neutral-500">
          <SearchIcon className="h-5 w-5" />
        </div>
        <TextArea variant="body2" className="font-medium text-neutral-700">
          نتیجه‌ای یافت نشد
        </TextArea>
        <TextArea variant="caption" className="text-neutral-500">
          عبارت دیگری را برای جستجو امتحان کنید
        </TextArea>
      </div>
    </Card>
  );
}
