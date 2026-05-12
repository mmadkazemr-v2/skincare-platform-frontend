import {
    InvalidDiseaseCategoryError,
    InvalidDiseaseNameError,
    InvalidTreatmentDurationError,
} from "@/modules/disease";
import type {ConditionUpdatedDomainEvent} from "@/modules/disease";

export interface DiseaseState {
    id: string;
    name: string;
    category: string;
    description: string;
    relatedSymptomIds: string[];
    relatedSkinFeatureIds: string[];
    suggestedTreatmentIds: string[];
    treatmentDurationInDays: number;
    isActive: boolean;
    createdAt: string;
    updatedAt?: string;
}

export interface UpdateDiseaseInput {
    name: string;
    category: string;
    description: string;
    relatedSymptomIds: string[];
    relatedSkinFeatureIds: string[];
    suggestedTreatmentIds: string[];
    treatmentDurationInDays: number;
    isActive: boolean;
    updatedByExpertId?: string;
}

const normalizeIds = (ids: string[]): string[] =>
    Array.from(new Set(ids.map((id) => id.trim()).filter(Boolean)));

export class DiseaseAggregate {
    private domainEvents: ConditionUpdatedDomainEvent[] = [];

    private constructor(private state: DiseaseState) {}

    static rehydrate(state: DiseaseState): DiseaseAggregate {
        return new DiseaseAggregate({
            ...state,
            name: state.name.trim(),
            category: state.category.trim(),
            description: state.description.trim(),
            relatedSymptomIds: normalizeIds(state.relatedSymptomIds),
            relatedSkinFeatureIds: normalizeIds(state.relatedSkinFeatureIds),
            suggestedTreatmentIds: normalizeIds(state.suggestedTreatmentIds),
        });
    }

    get id(): string {
        return this.state.id;
    }

    update(input: UpdateDiseaseInput): void {
        const name = input.name.trim();
        const category = input.category.trim();
        const description = input.description.trim();

        if (!name) throw new InvalidDiseaseNameError();
        if (!category) throw new InvalidDiseaseCategoryError();
        if (!Number.isInteger(input.treatmentDurationInDays) || input.treatmentDurationInDays <= 0) {
            throw new InvalidTreatmentDurationError(input.treatmentDurationInDays);
        }

        const updatedAt = new Date().toISOString();

        this.state = {
            ...this.state,
            name,
            category,
            description,
            relatedSymptomIds: normalizeIds(input.relatedSymptomIds),
            relatedSkinFeatureIds: normalizeIds(input.relatedSkinFeatureIds),
            suggestedTreatmentIds: normalizeIds(input.suggestedTreatmentIds),
            treatmentDurationInDays: input.treatmentDurationInDays,
            isActive: input.isActive,
            updatedAt,
        };

        this.domainEvents.push({
            eventType: "ConditionUpdated",
            diseaseId: this.state.id,
            occurredAt: updatedAt,
            updatedByExpertId: input.updatedByExpertId,
        });
    }

    toState(): DiseaseState {
        return {
            ...this.state,
            relatedSymptomIds: [...this.state.relatedSymptomIds],
            relatedSkinFeatureIds: [...this.state.relatedSkinFeatureIds],
            suggestedTreatmentIds: [...this.state.suggestedTreatmentIds],
        };
    }

    pullDomainEvents(): ConditionUpdatedDomainEvent[] {
        const events = [...this.domainEvents];
        this.domainEvents = [];
        return events;
    }
}
