import React from "react";
import { Card } from "@/shared/ui/card";
import { TextArea } from "@/shared/ui/typography/TextArea";
import { Button } from "@/shared/ui/button/Button";

interface HomeConsultationSectionProps {
  onConsultationClick: () => void;
}

export function HomeConsultationSection({ onConsultationClick }: HomeConsultationSectionProps) {
  return (
    <Card className="border-none bg-gradient-to-r from-primary-50 to-primary-100">
      <div className="space-y-3 p-6 text-center">
        <TextArea variant="subtitle">نیاز به مشاوره دارید؟</TextArea>
        <TextArea variant="body" className="text-neutral-600">
          با متخصصان پوست ما در ارتباط باشید
        </TextArea>
        <Button fullWidth onClick={onConsultationClick}>
          درخواست مشاوره
        </Button>
      </div>
    </Card>
  );
}
