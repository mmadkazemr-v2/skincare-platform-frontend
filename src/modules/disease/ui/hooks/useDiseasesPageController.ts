"use client";

import {useMemo, useState} from "react";
import type {Disease} from "@/modules/disease/domain/entities/Disease";
import type {DiseaseSeverity} from "@/modules/disease/domain/entities/Disease";
import {useCreateDisease} from "./useCreateDisease";
import {useDeleteDisease} from "./useDeleteDisease";
import {useDiseases} from "./useDiseases";
import {useUpdateDisease} from "./useUpdateDisease";
import type {DiseaseForm, DiseaseView} from "../view-models/DiseaseManagement.vm";

const BASE_CATEGORY_ORDER = ["التهابی", "آلرژیک", "خودایمنی", "رنگدانه‌ای"] as const;
const BASE_CATEGORY_SET = new Set(BASE_CATEGORY_ORDER);

const INITIAL_FORM: DiseaseForm = {
    name: "",
    nameEn: "",
    severity: "mild",
    category: "التهابی",
    description: "",
    symptoms: [],
    prevalence: "",
};

const mapEntityToView = (disease: Disease): DiseaseView => {
    return {
        id: disease.id,
        name: disease.name,
        nameEn: disease.nameEn || disease.name,
        category: disease.category || "التهابی",
        description: disease.description || "",
        symptoms: disease.symptoms || [],
        prevalence: disease.prevalence || "نامشخص",
        severity: (disease.severity || "mild") as DiseaseSeverity,
    };
};

const toCleanedSymptoms = (input: string): string[] =>
    input
        .split(/[,،]/)
        .map((item) => item.trim())
        .filter(Boolean);

const buildCreateDetails = (form: DiseaseForm, cleanedSymptoms: string[]) => ({
    causes: [`نیازمند بررسی تخصصی برای ${form.name}`, "زمینه ژنتیکی یا هورمونی", "عوامل محیطی"],
    treatments: [
        {
            type: "موضعی",
            items: ["پاکسازی ملایم", "داروی موضعی مناسب پوست"],
        },
        {
            type: "مراقبت",
            items: ["استفاده مداوم از ضدآفتاب", "پیگیری دوره‌ای با متخصص"],
        },
    ],
    prevention: ["مراقبت روزانه منظم", "پرهیز از محرک‌های پوستی", "پیگیری درمان"],
    statistics: {
        prevalence: form.prevalence || "نامشخص",
        ageRange: "متغیر",
        gender: "هر دو جنس",
        chronic: "وابسته به نوع بیماری",
    },
    symptoms: cleanedSymptoms,
});

export function useDiseasesPageController() {
    const {data: diseaseEntities = [], isLoading, isError} = useDiseases();
    const createDisease = useCreateDisease();
    const updateDisease = useUpdateDisease();
    const deleteDisease = useDeleteDisease();

    const [searchQuery, setSearchQuery] = useState("");
    const [formOpen, setFormOpen] = useState(false);
    const [editTarget, setEditTarget] = useState<DiseaseView | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<DiseaseView | null>(null);
    const [form, setForm] = useState<DiseaseForm>(INITIAL_FORM);
    const [symptomsInput, setSymptomsInput] = useState("");

    const diseases = useMemo<DiseaseView[]>(
        () => diseaseEntities.map(mapEntityToView),
        [diseaseEntities]
    );

    const categoryOrder = useMemo(() => {
        const dynamicCategories = diseases
            .map((item) => item.category)
            .filter((category) => !BASE_CATEGORY_SET.has(category as (typeof BASE_CATEGORY_ORDER)[number]));
        return [...BASE_CATEGORY_ORDER, ...dynamicCategories];
    }, [diseases]);

    const categoryTabs = useMemo(() => ["همه", ...categoryOrder], [categoryOrder]);

    const filteredDiseases = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        if (!query) return diseases;

        return diseases.filter((disease) =>
            [
                disease.name,
                disease.nameEn,
                disease.category,
                disease.description,
                ...disease.symptoms,
            ]
                .join(" ")
                .toLowerCase()
                .includes(query)
        );
    }, [diseases, searchQuery]);

    const groupedDiseases = useMemo(() => {
        const grouped: Record<string, DiseaseView[]> = {};

        categoryOrder.forEach((category) => {
            grouped[category] = [];
        });

        filteredDiseases.forEach((disease) => {
            if (!grouped[disease.category]) grouped[disease.category] = [];
            grouped[disease.category].push(disease);
        });

        return grouped;
    }, [categoryOrder, filteredDiseases]);

    const categoryCount = new Set(diseases.map((disease) => disease.category)).size;
    const symptomCount = diseases.reduce((total, disease) => total + disease.symptoms.length, 0);

    const openCreate = () => {
        setEditTarget(null);
        setForm({...INITIAL_FORM});
        setSymptomsInput("");
        setFormOpen(true);
    };

    const openEdit = (disease: DiseaseView) => {
        setEditTarget(disease);
        setForm({
            name: disease.name,
            nameEn: disease.nameEn,
            severity: disease.severity,
            category: disease.category,
            description: disease.description,
            symptoms: [...disease.symptoms],
            prevalence: disease.prevalence,
        });
        setSymptomsInput(disease.symptoms.join("، "));
        setFormOpen(true);
    };

    const handleSave = async () => {
        const cleanedSymptoms = toCleanedSymptoms(symptomsInput);

        try {
            if (editTarget) {
                await updateDisease.mutateAsync({
                    id: editTarget.id,
                    name: form.name,
                    category: form.category,
                    description: form.description,
                    relatedSymptomIds: cleanedSymptoms,
                    relatedSkinFeatureIds: [],
                    suggestedTreatmentIds: [],
                    treatmentDurationInDays: 30,
                    isActive: true,
                });
            } else {
                await createDisease.mutateAsync({
                    name: form.name,
                    englishName: form.nameEn,
                    category: form.category,
                    prevalence: form.prevalence,
                    description: form.description,
                    severity: form.severity,
                    ...buildCreateDetails(form, cleanedSymptoms),
                });
            }

            setFormOpen(false);
            setEditTarget(null);
        } catch {
            // Toast errors are handled by mutation hooks.
        }
    };

    const handleDelete = async () => {
        if (!deleteTarget) return;

        try {
            await deleteDisease.mutateAsync(deleteTarget.id);
            setDeleteTarget(null);
        } catch {
            // Toast errors are handled by mutation hooks.
        }
    };

    return {
        isLoading,
        isError,
        searchQuery,
        setSearchQuery,
        formOpen,
        form,
        symptomsInput,
        categoryOrder,
        categoryTabs,
        groupedDiseases,
        editTarget,
        deleteTarget,
        isSubmitting: createDisease.isPending || updateDisease.isPending,
        isDeleting: deleteDisease.isPending,
        diseasesCount: diseases.length,
        categoryCount,
        symptomCount,
        filteredDiseasesCount: filteredDiseases.length,
        setFormOpen,
        setForm,
        setSymptomsInput,
        setDeleteTarget,
        openCreate,
        openEdit,
        handleSave,
        handleDelete,
    };
}
