"use client";

import {useMemo} from "react";
import type {Disease, DiseaseSeverity} from "@/modules/disease/domain/entities/Disease";
import {mapHomeRankedDiseasesToVM} from "@/modules/disease/ui/mappers/home-disease.mapper";
import type {HomeDiseaseVM, HomeRankedDisease} from "@/modules/disease/ui/view-models/HomeDisease.vm";
import {useDiseases} from "./useDiseases";

const DEFAULT_VISIBLE_ITEMS = 4;
const MIN_REGISTERED_CASES = 24;
const SYMPTOM_WEIGHT = 31;
const SEVERITY_WEIGHT: Record<DiseaseSeverity, number> = {
    mild: 1,
    moderate: 2,
    severe: 3,
};

const buildHomeRankedDisease = (disease: Disease): HomeRankedDisease => {
    const symptoms = disease.symptoms;
    const symptomCount = symptoms.length;

    return {
        id: disease.id,
        name: disease.name,
        severity: disease.severity,
        category: disease.category || "عمومی",
        prevalence: disease.prevalence || "نامشخص",
        symptoms,
        count: Math.max(
            MIN_REGISTERED_CASES,
            symptomCount * SYMPTOM_WEIGHT + SEVERITY_WEIGHT[disease.severity] * 18
        ),
    };
};

const matchesQuery = (disease: HomeRankedDisease, normalizedQuery: string): boolean =>
    [disease.name, disease.category, disease.prevalence, ...disease.symptoms]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);

interface UseHomeCommonDiseasesResult {
    isLoading: boolean;
    visibleDiseases: HomeDiseaseVM[];
    totalFilteredCount: number;
    canViewAll: boolean;
}

export function useHomeCommonDiseases(searchQuery: string): UseHomeCommonDiseasesResult {
    const {data: diseaseEntities = [], isLoading} = useDiseases();

    const rankedDiseases = useMemo<HomeRankedDisease[]>(() => {
        return diseaseEntities
            .map(buildHomeRankedDisease)
            .sort((left, right) => right.count - left.count);
    }, [diseaseEntities]);

    const filteredDiseases = useMemo(() => {
        const normalizedQuery = searchQuery.trim().toLowerCase();
        if (!normalizedQuery) return rankedDiseases;

        return rankedDiseases.filter((disease) => matchesQuery(disease, normalizedQuery));
    }, [rankedDiseases, searchQuery]);

    const visibleDiseases = useMemo<HomeDiseaseVM[]>(
        () => mapHomeRankedDiseasesToVM(filteredDiseases.slice(0, DEFAULT_VISIBLE_ITEMS)),
        [filteredDiseases]
    );

    return {
        isLoading,
        visibleDiseases,
        totalFilteredCount: filteredDiseases.length,
        canViewAll: filteredDiseases.length > DEFAULT_VISIBLE_ITEMS,
    };
}

