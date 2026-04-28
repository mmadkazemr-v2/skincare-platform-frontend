"use client";

import React from "react";
import {Card} from "@/shared/ui/card/Card";
import {TextArea} from "@/shared/ui/typography/TextArea";
import {Badge} from "@/shared/ui/badge";
import {Button} from "@/shared/ui/button/Button";
import {useParams, useRouter} from "next/navigation";

export default function DiseaseDetailPage() {
    const params = useParams<{id: string}>();
    const id = params?.id || "";
    const router = useRouter();

    const disease = {
        id,
        name: "آکنه",
        nameEn: "Acne Vulgaris",
        severity: "moderate" as "mild" | "moderate" | "severe",
        category: "التهابی",
        description:
            "آکنه یک بیماری التهابی پوست است که در اثر انسداد فولیکول‌های مو و غدد چربی ایجاد می‌شود.",
        symptoms: [
            "جوش‌های قرمز و التهابی",
            "سر سیاه (کومدون باز)",
            "سر سفید (کومدون بسته)",
            "کیست‌های چرکی",
            "التهاب و قرمزی پوست",
            "درد و حساسیت در ناحیه آسیب‌دیده",
        ],
        causes: [
            "تولید بیش از حد چربی پوست",
            "تغییرات هورمونی",
            "باکتری Propionibacterium acnes",
            "انسداد منافذ پوست",
            "استرس",
            "برخی داروها",
        ],
        treatments: [
            {
                type: "موضعی",
                items: ["بنزوئیل پراکساید", "رتینوئیدها", "آنتی‌بیوتیک‌ها", "اسید سالیسیلیک"],
            },
            {
                type: "خوراکی",
                items: ["آنتی‌بیوتیک‌ها", "ایزوترتینوئین", "قرص‌های هورمونی", "اسپیرونولاکتون"],
            },
        ],
        prevention: [
            "شستشوی منظم صورت",
            "عدم لمس صورت",
            "محصولات غیرکومدوژنیک",
            "حذف آرایش قبل خواب",
        ],
        statistics: {
            prevalence: "85% نوجوانان",
            ageRange: "12-24 سال",
            gender: "هر دو جنس",
            chronic: "می‌تواند مزمن باشد",
        },
    };

    const getSeverityVariant = (severity: "mild" | "moderate" | "severe") => {
        switch (severity) {
            case "mild":
                return "success";
            case "moderate":
                return "warning";
            case "severe":
                return "error";
        }
    };

    return (
        <div className="space-y-6 py-6">

            {/* Disease Info */}

            <Card className="border border-primary-100 bg-primary-50 shadow-soft">
                <div className="space-y-4 p-6">
                    <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1">
                            <TextArea variant="title" className="text-primary-900">
                                {disease.name}
                            </TextArea>

                            {/* English name */}
                            <TextArea variant="body" className="text-neutral-600">
                                {disease.nameEn}
                            </TextArea>
                        </div>

                        <Badge variant={getSeverityVariant(disease.severity)}>
                            {disease.severity === "mild" && "خفیف"}
                            {disease.severity === "moderate" && "متوسط"}
                            {disease.severity === "severe" && "شدید"}
                        </Badge>
                    </div>

                    {/* Description */}
                    <TextArea variant="body" className="text-primary-900/90 leading-relaxed">
                        {disease.description}
                    </TextArea>
                </div>
            </Card>

            {/* Symptoms */}
            <Card>
                <div className="p-6 space-y-3">
                    <TextArea variant="subtitle" className="text-primary-900">علائم</TextArea>
                    <ul className="space-y-2">
                        {disease.symptoms.map((symptom, i) => (
                            <li key={i} className="flex gap-2">
                                <span className="text-primary-500 mt-1">•</span>
                                <TextArea variant="body" className="text-neutral-800">
                                    {symptom}
                                </TextArea>
                            </li>
                        ))}
                    </ul>
                </div>
            </Card>

            {/* Causes */}
            <Card>
                <div className="p-6 space-y-3">
                    <TextArea variant="subtitle" className="text-primary-900">علل ایجاد</TextArea>
                    <ul className="space-y-2">
                        {disease.causes.map((cause, i) => (
                            <li key={i} className="flex gap-2">
                                <span className="mt-1 text-primary-500">•</span>
                                <TextArea variant="body" className="text-neutral-800">
                                    {cause}
                                </TextArea>
                            </li>
                        ))}
                    </ul>
                </div>
            </Card>

            {/* Treatments */}
            <Card>
                <div className="p-6 space-y-4">
                    <TextArea variant="subtitle" className="text-primary-900">روش‌های درمان</TextArea>
                    {disease.treatments.map((t, i) => (
                        <div key={i} className="space-y-2">
                            <TextArea variant="body" className="font-medium text-primary-900">
                                {t.type}
                            </TextArea>
                            <ul className="space-y-1 mr-4">
                                {t.items.map((item, idx) => (
                                    <li key={idx} className="flex gap-2">
                                        <span className="text-success-600 mt-1">✓</span>
                                        <TextArea variant="body" className="text-neutral-800">
                                            {item}
                                        </TextArea>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </Card>

            {/* Prevention */}
            <Card>
                <div className="p-6 space-y-3">
                    <TextArea variant="subtitle" className="text-primary-900">پیشگیری</TextArea>
                    <ul className="space-y-2">
                        {disease.prevention.map((item, index) => (
                            <li key={index} className="flex gap-2">
                                <span className="mt-1 text-primary-600">✓</span>
                                <TextArea variant="body" className="text-neutral-800">
                                    {item}
                                </TextArea>
                            </li>
                        ))}
                    </ul>
                </div>
            </Card>

            {/* Statistics */}
            <Card>
                <div className="p-6 space-y-3">
                    <TextArea variant="subtitle" className="text-primary-900">آمار و اطلاعات</TextArea>

                    <div className="grid grid-cols-2 gap-3">
                        {Object.entries(disease.statistics).map(([key, val]) => (
                            <div key={key} className="rounded-xl border border-primary-100 bg-primary-50 p-3">
                                <TextArea variant="caption" className="text-primary-700">
                                    {key}
                                </TextArea>
                                <TextArea variant="body" className="text-neutral-800">
                                    {val}
                                </TextArea>
                            </div>
                        ))}
                    </div>
                </div>
            </Card>

            {/* Warning */}
            <Card className="bg-warning-50 border-warning-200">
                <div className="p-4 space-y-2">
                    <TextArea variant="subtitle" className="text-warning-800">
                        ⚠️ توجه
                    </TextArea>
                    <TextArea variant="body" className="text-warning-700">
                        این اطلاعات جایگزین تشخیص پزشک نیست.
                    </TextArea>
                </div>
            </Card>

            {/* Footer Buttons */}
            <div className="flex gap-2">
                <Button fullWidth onClick={() => router.push("/history")}>
                    درخواست مشاوره
                </Button>
                <Button variant="secondary" fullWidth onClick={() => router.push("/visit")}>
                    شروع ویزیت این بیماری
                </Button>
            </div>
        </div>
    );
}
