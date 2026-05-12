"use client";

import React, {useMemo, useState} from "react";
import {Card, TreatmentHistoryCard} from "@/shared/ui/card";
import {TextArea} from "@/shared/ui/typography/TextArea";
import {Tabs} from "@/shared/ui/tabs";
import {SearchBar} from "@/shared/ui/search-bar";
import {useRouter} from "next/navigation";
import {useDiseases} from "@/modules/disease";

export default function HistoryPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const router = useRouter();

    const {data: diseaseEntities = []} = useDiseases();

    const diseaseCatalog = useMemo(() => diseaseEntities.map((item) => item.toJSON()), [diseaseEntities]);

    const scanHistory = useMemo(() => {
        const fallback = [
            {name: "آکنه", severity: "moderate" as const},
            {name: "اگزما", severity: "mild" as const},
            {name: "پسوریازیس", severity: "severe" as const},
        ];

        return [0, 1, 2].map((index) => {
            const disease = diseaseCatalog[index];
            const fallbackDisease = fallback[index];
            return {
                id: `scan_${index + 1}`,
                date: ["1403/02/15", "1403/02/10", "1403/01/28"][index],
                time: ["14:30", "09:15", "16:45"][index],
                disease: disease?.name || fallbackDisease.name,
                diseaseId: disease?.id || "",
                severity: disease?.severity || fallbackDisease.severity,
                confidence: [92, 87, 95][index],
                image: "/placeholder-scan.jpg",
            };
        });
    }, [diseaseCatalog]);

    const consultations = [
        {
            id: "1",
            date: "1403/02/12",
            doctor: "دکتر سارا احمدی",
            specialty: "متخصص پوست",
            status: "completed" as "completed" | "pending" | "cancelled",
            notes: "درمان با کرم‌های موضعی توصیه شد",
        },
        {
            id: "2",
            date: "1403/02/05",
            doctor: "دکتر علی رضایی",
            specialty: "متخصص پوست و مو",
            status: "pending" as "completed" | "pending" | "cancelled",
            notes: "در انتظار نتایج آزمایش",
        },
    ];

    const filteredScanHistory = scanHistory.filter((scan) =>
        `${scan.disease} ${scan.date} ${scan.time}`.includes(searchQuery)
    );

    const filteredConsultations = consultations.filter((consultation) =>
        `${consultation.doctor} ${consultation.specialty} ${consultation.notes} ${consultation.date}`.includes(searchQuery)
    );

    const tabs = [
        {
            id: "scans",
            label: "ویزیت‌ها",
            content: (
                <div className="space-y-3">
                    {filteredScanHistory.map((scan) => (
                        <TreatmentHistoryCard
                            key={scan.id}
                            date={`${scan.date} - ${scan.time}`}
                            treatmentType={scan.disease}
                            note={`${scan.confidence}% اطمینان تشخیص - وضعیت ${
                                scan.severity === "mild" ? "خفیف" : scan.severity === "moderate" ? "متوسط" : "شدید"
                            }`}
                            progress={scan.confidence}
                            beforeImage={scan.image}
                            afterImage={scan.image}
                            onClick={() => {
                                if (!scan.diseaseId) return;
                                router.push(`/diseases/${scan.diseaseId}`);
                            }}
                        />
                    ))}
                </div>
            ),
        }
    ];

    return (
        <div className="space-y-6 py-6">
            <Card className="border-none bg-gradient-to-r from-primary-600 to-primary-400 text-white">
                <div className="space-y-2 p-6">
                    <TextArea variant="title" className="text-white">
                        تاریخچه درمان
                    </TextArea>
                    <TextArea variant="body" className="text-primary-50/90">
                        سوابق ویزیت و مشاوره‌های شما
                    </TextArea>
                </div>
            </Card>

            <div className="grid grid-cols-2 gap-3">
                <Card>
                    <div className="space-y-1 p-4">
                        <TextArea variant="small">ویزیت‌های ثبت‌شده</TextArea>
                        <TextArea variant="subtitle">{scanHistory.length}</TextArea>
                    </div>
                </Card>
                <Card>
                    <div className="space-y-1 p-4">
                        <TextArea variant="small">مشاوره‌های ثبت‌شده</TextArea>
                        <TextArea variant="subtitle">{consultations.length}</TextArea>
                    </div>
                </Card>
            </div>

            <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="جستجو در تاریخچه..."
            />

            <div className="rounded-xl border border-neutral-100 bg-white px-2 shadow-sm">
                <Tabs tabs={tabs} defaultTab="scans"/>
            </div>

            {filteredScanHistory.length === 0 && filteredConsultations.length === 0 && (
                <Card>
                    <div className="p-12 text-center space-y-3">
                        <TextArea variant="body" className="text-neutral-500">
                            هنوز سابقه‌ای ثبت نشده است
                        </TextArea>
                        <TextArea variant="caption" className="text-neutral-400">
                            اولین ویزیت خود را ثبت کنید
                        </TextArea>
                    </div>
                </Card>
            )}
        </div>
    );
}
