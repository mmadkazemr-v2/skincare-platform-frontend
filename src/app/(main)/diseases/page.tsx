"use client";

import React, {useState} from "react";
import {Card} from "@/shared/ui/card/Card";
import {TextArea} from "@/shared/ui/typography/TextArea";
import {SearchBar} from "@/shared/ui/search-bar";
import {Badge} from "@/shared/ui/badge";
import {Tabs} from "@/shared/ui/tabs";
import {useRouter} from "next/navigation";

export default function DiseasesPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const router = useRouter();

    const diseases = [
        {
            id: "1",
            name: "آکنه",
            nameEn: "Acne",
            severity: "mild" as const,
            category: "التهابی",
            description: "التهاب غدد چربی پوست که منجر به ایجاد جوش می‌شود",
            symptoms: ["جوش‌های قرمز", "سر سیاه", "سر سفید", "التهاب"],
            prevalence: "بسیار شایع",
        },
        {
            id: "2",
            name: "اگزما",
            nameEn: "Eczema",
            severity: "moderate" as const,
            category: "آلرژیک",
            description: "التهاب مزمن پوست با خارش و قرمزی",
            symptoms: ["خارش شدید", "قرمزی", "خشکی پوست", "پوسته‌پوسته شدن"],
            prevalence: "شایع",
        },
        {
            id: "3",
            name: "پسوریازیس",
            nameEn: "Psoriasis",
            severity: "severe" as const,
            category: "خودایمنی",
            description: "بیماری خودایمنی با تشکیل پلاک‌های قرمز و پوسته‌دار",
            symptoms: ["پلاک‌های قرمز", "پوسته نقره‌ای", "خارش", "درد"],
            prevalence: "نسبتاً شایع",
        },
        {
            id: "4",
            name: "ملاسما",
            nameEn: "Melasma",
            severity: "mild" as const,
            category: "رنگدانه‌ای",
            description: "لکه‌های قهوه‌ای روی پوست صورت",
            symptoms: ["لکه‌های قهوه‌ای", "تیرگی پوست", "عدم تقارن رنگ"],
            prevalence: "شایع در خانم‌ها",
        },
        {
            id: "5",
            name: "روزاسه",
            nameEn: "Rosacea",
            severity: "moderate" as const,
            category: "التهابی",
            description: "قرمزی مزمن صورت با رگ‌های عنکبوتی",
            symptoms: ["قرمزی صورت", "رگ‌های قابل مشاهده", "جوش‌های کوچک"],
            prevalence: "شایع",
        },
        {
            id: "6",
            name: "ویتیلیگو",
            nameEn: "Vitiligo",
            severity: "moderate" as const,
            category: "خودایمنی",
            description: "از دست دادن رنگدانه پوست",
            symptoms: ["لکه‌های سفید", "از دست دادن رنگ", "تغییر رنگ مو"],
            prevalence: "نادر",
        },
    ];

    const categories = ["همه", "التهابی", "آلرژیک", "خودایمنی", "رنگدانه‌ای"];

    const getSeverityVariant = (severity: string) => {
        switch (severity) {
            case "mild":
                return "success";
            case "moderate":
                return "warning";
            case "severe":
                return "error"; // مهم: danger → error (پالت استاندارد)
            default:
                return "neutral";
        }
    };

    const filteredDiseases = diseases.filter((disease) => {
        const query = searchQuery.toLowerCase();
        return (
            disease.name.toLowerCase().includes(query) ||
            disease.nameEn.toLowerCase().includes(query) ||
            disease.symptoms.some((s) => s.toLowerCase().includes(query))
        );
    });

    const tabs = categories.map((category) => ({
        id: category,
        label: category,
        content: (
            <div className="space-y-3">
                {filteredDiseases
                    .filter((d) => category === "همه" || d.category === category)
                    .map((disease) => (
                        <Card
                            key={disease.id}
                            onClick={() => router.push(`/diseases/${disease.id}`)}
                            className="border border-neutral-100 bg-white shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99]"
                        >
                            <div className="p-4 space-y-3">
                                <div className="flex items-start justify-between">
                                    <div className="flex-1 space-y-0.5">
                                        <TextArea variant="subtitle" className="text-neutral-900">
                                            {disease.name}
                                        </TextArea>
                                        <TextArea variant="caption" className="text-neutral-500">
                                            {disease.nameEn}
                                        </TextArea>
                                    </div>

                                    <Badge variant={getSeverityVariant(disease.severity)} size="sm">
                                        {disease.severity === "mild" && "خفیف"}
                                        {disease.severity === "moderate" && "متوسط"}
                                        {disease.severity === "severe" && "شدید"}
                                    </Badge>
                                </div>

                                <TextArea variant="body" className="text-neutral-700">
                                    {disease.description}
                                </TextArea>

                                <div className="flex flex-wrap gap-1">
                                    {disease.symptoms.slice(0, 3).map((symptom, i) => (
                                        <Badge key={i} variant="neutral" size="sm">
                                            {symptom}
                                        </Badge>
                                    ))}

                                    {disease.symptoms.length > 3 && (
                                        <Badge variant="neutral" size="sm">
                                            +{disease.symptoms.length - 3}
                                        </Badge>
                                    )}
                                </div>

                                <div className="pt-2 border-t border-neutral-200">
                                    <TextArea variant="caption" className="text-neutral-600">
                                        شیوع: {disease.prevalence}
                                    </TextArea>
                                </div>
                            </div>
                        </Card>
                    ))}
            </div>
        ),
    }));

    return (
        <div className="space-y-6 py-6">
            {/* Header Section */}
            <Card
                className="border-none bg-gradient-to-r from-primary-600 via-primary-500 to-primary-400 text-white shadow-lg shadow-neutral-900/20">
                <div className="space-y-2 p-6">
                    <TextArea variant="title" className="text-white">
                        بیماری‌های پوستی
                    </TextArea>
                    <TextArea variant="body" className="text-primary-50/90">
                        اطلاعات کامل درباره بیماری‌ها
                    </TextArea>
                </div>
            </Card>

            {/* Search */}
            <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="جستجوی بیماری یا علائم..."
                className="rounded-xl bg-white/80"
            />

            {/* Tabs */}
            <div className="rounded-2xl border border-neutral-100 bg-white p-2 shadow-sm">
                <Tabs tabs={tabs} defaultTab="همه"/>
            </div>

            {/* Empty State */}
            {filteredDiseases.length === 0 && (
                <Card className="shadow-soft">
                    <div className="p-12 text-center space-y-3">
                        <TextArea variant="body" className="text-neutral-500">
                            نتیجه‌ای یافت نشد
                        </TextArea>
                        <TextArea variant="caption" className="text-neutral-400">
                            کلمات کلیدی دیگری را امتحان کنید
                        </TextArea>
                    </div>
                </Card>
            )}
        </div>
    );
}
