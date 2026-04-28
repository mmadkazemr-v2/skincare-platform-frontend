"use client";

import React from "react";
import { Card } from "@/shared/ui/card";
import { TextArea } from "@/shared/ui/typography/TextArea";
import { Button } from "@/shared/ui/button/Button";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  return (
    <div className="min-h-[calc(100vh-7.5rem)] py-8">
      <div className="mx-auto flex w-full max-w-md flex-col justify-center gap-6">
        <div className="space-y-3 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-primary-600 via-secondary-600 to-secondary-700 text-3xl font-black text-white shadow-xl shadow-secondary-900/20">
            E
          </div>
          <TextArea variant="title">ثبت نام عمومی غیرفعال است</TextArea>
          <TextArea variant="body" className="text-neutral-600">
            این سامانه مخصوص کارشناس است و کلاینت فقط توسط کارشناس ثبت می شود.
          </TextArea>
        </div>

        <Card padding="md" className="space-y-3 border-secondary-200 bg-secondary-50/70">
          <TextArea variant="subtitle">فرآیند ورود کلاینت</TextArea>
          <TextArea variant="body2" className="text-neutral-700">
            زمانی که درمان برای کلاینت شروع می شود، کارشناس اطلاعات کلاینت را داخل
            پنل ثبت می کند و جلسه های درمانی ایجاد می شوند.
          </TextArea>
        </Card>

        <Button fullWidth onClick={() => router.push("/login")}>
          بازگشت به ورود کارشناس
        </Button>

        <TextArea variant="caption" className="text-center text-neutral-600">
          اگر نیاز به دسترسی جدید دارید با مالک سامانه هماهنگ کنید.
        </TextArea>
      </div>
    </div>
  );
}
