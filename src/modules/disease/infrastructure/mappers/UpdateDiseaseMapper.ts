import {DiseaseAggregate, type DiseaseState} from "@/modules/disease/domain/aggregates/DiseaseAggregate";
import type {DiseaseDTO, UpdateDiseaseDTO} from "@/modules/disease/api";

export const mapDiseaseDTOToAggregate = (dto: DiseaseDTO): DiseaseAggregate => {
    const mapTreatmentItemsToIds = (items?: string[]) =>
        (items ?? []).map((item) => item.trim()).filter(Boolean);

    const mapTreatmentsToIds = (treatments?: DiseaseDTO["treatments"]) =>
        (treatments ?? [])
            .flatMap((treatment) => mapTreatmentItemsToIds(treatment.items))
            .filter(Boolean);

    const state: DiseaseState = {
        id: dto.id,
        name: dto.name,
        category: dto.category,
        description: dto.description,
        relatedSymptomIds: dto.symptoms ?? [],
        relatedSkinFeatureIds: dto.causes ?? [],
        suggestedTreatmentIds: mapTreatmentsToIds(dto.treatments),
        treatmentDurationInDays: 1,
        isActive: true,
        createdAt: dto.createdAt,
        updatedAt: dto.updatedAt,
    };

    return DiseaseAggregate.rehydrate(state);
};

export const mapAggregateToUpdateDiseaseDTO = (aggregate: DiseaseAggregate): UpdateDiseaseDTO => {
    const state = aggregate.toState();

    return {
        name: state.name,
        englishName: state.name,
        category: state.category,
        description: state.description,
        symptoms: state.relatedSymptomIds,
        causes: state.relatedSkinFeatureIds,
        treatments: state.suggestedTreatmentIds.length
            ? [{type: "پیشنهاد شده", items: state.suggestedTreatmentIds}]
            : [],
    };
};
