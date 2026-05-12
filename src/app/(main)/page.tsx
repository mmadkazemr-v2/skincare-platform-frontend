"use client";

import React, {useState} from "react";
import {ScanIcon, AlertIcon, HeartIcon, PlusIcon} from "@/shared/ui/icons";
import {useRouter} from "next/navigation";
import {useHomeCommonDiseases} from "@/modules/disease";
import {
    HomeHeroSection,
    HomeSearchSection,
    HomeQuickActionsSection,
    HomeCommonDiseasesSection,
    HomeConsultationSection,
    type HomeQuickAction,
} from "./_components/home";

export default function HomePage() {
    const [searchQuery, setSearchQuery] = useState("");
    const router = useRouter();
    const {isLoading, visibleDiseases, totalFilteredCount, canViewAll} = useHomeCommonDiseases(searchQuery);

    const quickActions: HomeQuickAction[] = [
        {
            id: "visit",
            title: "ویزیت درمانی",
            description: "ثبت و تحلیل کامل جلسه",
            icon: <ScanIcon className="w-8 h-8"/>,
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

    return (
        <div className="space-y-6 py-6">
            <HomeHeroSection/>

            <HomeSearchSection value={searchQuery} onChange={setSearchQuery}/>

            <HomeQuickActionsSection
                actions={quickActions}
                onAction={(href) => router.push(href)}
            />

            <HomeCommonDiseasesSection
                isLoading={isLoading}
                visibleDiseases={visibleDiseases}
                totalFilteredCount={totalFilteredCount}
                canViewAll={canViewAll}
                onViewAllDiseases={() => router.push("/diseases")}
                onDiseaseClick={(id) => router.push(`/diseases/${id}`)}
            />

            <HomeConsultationSection onConsultationClick={() => router.push("/history")}/>
        </div>
    );
}
