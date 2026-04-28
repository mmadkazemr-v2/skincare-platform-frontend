"use client";

import React, {useState} from "react";
import {ActionCard, Card} from "@/shared/ui/card";
import {TextArea} from "@/shared/ui/typography/TextArea";
import {SearchBar} from "@/shared/ui/search-bar";
import {Badge} from "@/shared/ui/badge";
import {Button} from "@/shared/ui/button/Button";
import {ScanIcon, AlertIcon, HeartIcon, PlusIcon} from "@/shared/ui/icons";
import {useRouter} from "next/navigation";

export default function HomePage() {
    const [searchQuery, setSearchQuery] = useState("");
    const router = useRouter();

    const quickActions = [
        {
            id: "visit",
            title: "ویزیت درمانی",
            description: "ثبت و تحلیل کامل جلسه",
            icon: <ScanIcon className="w-8 h-8"/>,
            // ✅ اصلاح رنگ با primary palette
            color: "bg-primary-100 text-primary-700",
            href: "/visit",
        },
        {
            id: "emergency",
            title: "مشاوره فوری",
            description: "دسترسی سریع به متخصص",
            icon: <AlertIcon className="w-8 h-8"/>,
            color: "bg-error-100 text-error-700",
            href: "/history",
        },
        {
            id: "skincare",
            title: "مراقبت روزانه",
            description: "برنامه مراقبت شخصی",
            icon: <HeartIcon className="w-8 h-8"/>,
            color: "bg-success-100 text-success-700",
            href: "/profile",
        },
        {
            id: "workspace",
            title: "ثبت کلاینت",
            description: "افزودن کلاینت توسط کارشناس",
            icon: <PlusIcon className="w-8 h-8"/>,
            color: "bg-neutral-100 text-neutral-700",
            href: "/workspace?createClient=1",
        },
    ];

    const commonDiseases = [
        {id: "1", name: "آکنه", severity: "mild" as const, count: 234},
        {id: "2", name: "اگزما", severity: "moderate" as const, count: 156},
        {id: "3", name: "پسوریازیس", severity: "severe" as const, count: 89},
        {id: "4", name: "ملاسما", severity: "mild" as const, count: 67},
    ];

    const getSeverityVariant = (severity: string) => {
        switch (severity) {
            case "mild":
                return "success";
            case "moderate":
                return "warning";
            case "severe":
                return "danger";
            default:
                return "default";
        }
    };

    return (
        <div className="space-y-6 py-6">
            {/* ✅ اصلاح رنگ گرادینت هدر */}
            <Card
                className="border-none bg-gradient-to-br from-primary-600 via-primary-500 to-primary-400 text-white shadow-lg">
                <div className="space-y-4 p-6">
                    <TextArea variant="title" className="text-white">
                        پلتفرم مراقبت از پوست
                    </TextArea>
                    <TextArea variant="body" className="text-primary-50/90">
                        تشخیص هوشمند و مراقبت تخصصی
                    </TextArea>

                    {/* Stats */}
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

            {/* Search bar */}
            <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="جستجوی بیماری یا علائم..."
                className="rounded-xl bg-white/80"
            />

            {/* Quick Actions */}
            <div className="space-y-3">
                <TextArea variant="subtitle">دسترسی سریع</TextArea>
                <div className="grid grid-cols-2 gap-3">
                    {quickActions.map((action) => (
                        <ActionCard
                            key={action.id}
                            icon={<div className={`rounded-xl p-2 ${action.color}`}>{action.icon}</div>}
                            title={action.title}
                            description={action.description}
                            actionLabel="شروع"
                            onAction={() => router.push(action.href)}
                            highlighted={action.id === "visit"}
                        />
                    ))}
                </div>
            </div>

            {/* Common Diseases */}
            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <TextArea variant="subtitle">بیماری‌های شایع</TextArea>
                    <Button variant="ghost" size="sm" onClick={() => router.push("/diseases")}>
                        مشاهده همه
                    </Button>
                </div>

                <div className="space-y-2">
                    {commonDiseases.map((disease) => (
                        <Card
                            key={disease.id}
                            onClick={() => router.push(`/diseases/${disease.id}`)}
                            className="group border border-neutral-100 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99]"
                        >
                            <div className="flex items-center justify-between p-4">
                                <div className="flex-1">
                                    <TextArea variant="body">{disease.name}</TextArea>
                                    <TextArea variant="caption" className="text-neutral-500">
                                        {disease.count} مورد ثبت شده
                                    </TextArea>
                                </div>
                                <Badge variant={getSeverityVariant(disease.severity)} size="sm">
                                    {disease.severity === "mild" && "خفیف"}
                                    {disease.severity === "moderate" && "متوسط"}
                                    {disease.severity === "severe" && "شدید"}
                                </Badge>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Consultation Call-to-Action */}
            <Card className="border-none bg-gradient-to-r from-primary-50 to-primary-100">
                <div className="p-6 text-center space-y-3">
                    <TextArea variant="subtitle">نیاز به مشاوره دارید؟</TextArea>
                    <TextArea variant="body" className="text-neutral-600">
                        با متخصصان پوست ما در ارتباط باشید
                    </TextArea>
                    <Button fullWidth onClick={() => router.push("/history")}>
                        درخواست مشاوره
                    </Button>
                </div>
            </Card>
        </div>
    );
}
