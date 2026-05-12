import React from "react";
import { Card } from "@/shared/ui/card";
import { TextArea } from "@/shared/ui/typography/TextArea";

export function HomeHeroSection() {
  return (
    <Card className="border-none bg-gradient-to-br from-primary-600 via-primary-500 to-primary-400 text-white shadow-lg">
      <div className="space-y-4 p-6">
        <TextArea variant="title" className="text-white">
          پلتفرم مراقبت از پوست
        </TextArea>
        <TextArea variant="body" className="text-primary-50/90">
          تشخیص هوشمند و مراقبت تخصصی
        </TextArea>

        <div className="grid grid-cols-3 gap-2 pt-1">
          <div className="rounded-xl bg-white/15 p-2 text-center">
            <p className="text-sm font-semibold">320+</p>
            <p className="text-xs text-primary-50/90">کلاینت</p>
          </div>
          <div className="rounded-xl bg-white/15 p-2 text-center">
            <p className="text-sm font-semibold">94%</p>
            <p className="text-xs text-primary-50/90">رضایت</p>
          </div>
          <div className="rounded-xl bg-white/15 p-2 text-center">
            <p className="text-sm font-semibold">28 روز</p>
            <p className="text-xs text-primary-50/90">چرخه درمان</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
