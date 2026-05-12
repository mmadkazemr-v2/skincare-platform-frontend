"use client";

import React from "react";
import {useParams, useRouter} from "next/navigation";
import {useDiseases} from "@/modules/disease";
import {
    DiseaseDetailLoadingState,
    DiseaseDetailNotFoundState,
    DiseaseFooterActions,
    DiseaseHeroCard,
    DiseaseListCard,
    DiseaseStatisticsCard,
    DiseaseTreatmentsCard,
    DiseaseWarningCard,
    type DiseaseDetailStatistics,
} from "./_components";

export default function DiseaseDetailPage() {
    const params = useParams<{ id: string | string[] }>();
    const routeParam = params?.id;
    const routeId = Array.isArray(routeParam) ? routeParam[0] : routeParam || "";
    const router = useRouter();

    const {data: diseases = [], isLoading, isError} = useDiseases();

    const diseaseEntity = diseases.find((item) => item.id === routeId);

    if (isLoading) {
        return <DiseaseDetailLoadingState/>;
    }

    if (isError || !diseaseEntity) {
        return <DiseaseDetailNotFoundState onBack={() => router.push("/diseases")}/>;
    }

    const disease = diseaseEntity.toJSON();
    const statistics: DiseaseDetailStatistics = disease.statistics || {
        prevalence: disease.prevalence || "نامشخص",
        ageRange: "نامشخص",
        gender: "نامشخص",
        chronic: "نامشخص",
    };

    return (
        <div className="space-y-6 py-6">
            <DiseaseHeroCard disease={disease}/>

            <DiseaseListCard
                title="علائم"
                items={disease.symptoms}
                marker="•"
                markerClassName="text-primary-500"
            />

            <DiseaseListCard
                title="علل ایجاد"
                items={disease.causes || []}
                marker="•"
                markerClassName="text-primary-500"
            />

            <DiseaseTreatmentsCard treatments={disease.treatments || []}/>

            <DiseaseListCard
                title="پیشگیری"
                items={disease.prevention || []}
                marker="✓"
                markerClassName="text-primary-600"
            />

            <DiseaseStatisticsCard statistics={statistics}/>

            <DiseaseWarningCard/>

            <DiseaseFooterActions
                onConsultationClick={() => router.push("/history")}
                onVisitClick={() => router.push("/visit")}
            />
        </div>
    );
}
