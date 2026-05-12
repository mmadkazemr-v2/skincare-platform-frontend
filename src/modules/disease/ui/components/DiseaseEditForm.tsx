"use client";

import React, {useMemo, useState} from "react";
import {useUpdateDisease} from "@/modules/disease/ui/hooks/useUpdateDisease";
import type {UpdateDiseaseCommandProps} from "@/modules/disease/application/commands/update/UpdateDiseaseCommand";

interface DiseaseEditFormProps {
    initialValues: UpdateDiseaseCommandProps;
    onSaved?: (diseaseId: string) => void;
}

const toCsv = (items: string[]) => items.join(", ");
const fromCsv = (value: string) =>
    value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

export function DiseaseEditForm({initialValues, onSaved}: DiseaseEditFormProps) {
    const updateDisease = useUpdateDisease();

    const [name, setName] = useState(initialValues.name);
    const [category, setCategory] = useState(initialValues.category);
    const [description, setDescription] = useState(initialValues.description);
    const [duration, setDuration] = useState(String(initialValues.treatmentDurationInDays));
    const [isActive, setIsActive] = useState(initialValues.isActive);

    const [symptomsText, setSymptomsText] = useState(toCsv(initialValues.relatedSymptomIds));
    const [skinFeaturesText, setSkinFeaturesText] = useState(toCsv(initialValues.relatedSkinFeatureIds));
    const [treatmentsText, setTreatmentsText] = useState(toCsv(initialValues.suggestedTreatmentIds));

    const canSubmit = useMemo(
        () => name.trim().length > 0 && category.trim().length > 0 && Number(duration) > 0,
        [name, category, duration]
    );

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        if (!canSubmit) return;

        const result = await updateDisease.mutateAsync({
            id: initialValues.id,
            name,
            category,
            description,
            relatedSymptomIds: fromCsv(symptomsText),
            relatedSkinFeatureIds: fromCsv(skinFeaturesText),
            suggestedTreatmentIds: fromCsv(treatmentsText),
            treatmentDurationInDays: Number(duration),
            isActive,
            requestedByExpertId: initialValues.requestedByExpertId,
        });

        onSaved?.(result.id);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-3">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Disease name"/>
            <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category"/>
            <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Description"
            />
            <input
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                type="number"
                min={1}
                placeholder="Treatment duration (days)"
            />
            <input
                value={symptomsText}
                onChange={(e) => setSymptomsText(e.target.value)}
                placeholder="Related symptom IDs (comma-separated)"
            />
            <input
                value={skinFeaturesText}
                onChange={(e) => setSkinFeaturesText(e.target.value)}
                placeholder="Related skin feature IDs (comma-separated)"
            />
            <input
                value={treatmentsText}
                onChange={(e) => setTreatmentsText(e.target.value)}
                placeholder="Suggested treatment IDs (comma-separated)"
            />

            <label>
                <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                />
                Active
            </label>

            <button disabled={!canSubmit || updateDisease.isPending} type="submit">
                {updateDisease.isPending ? "Saving..." : "Save"}
            </button>

            {updateDisease.error && <p className="text-red-600">{updateDisease.error.message}</p>}
        </form>
    );
}
