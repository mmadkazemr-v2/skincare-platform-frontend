import type {DiseaseProps} from "@/modules/disease/domain/entities/Disease";

export type DiseaseView = Pick<
    DiseaseProps,
    "id" | "name" | "nameEn" | "severity" | "category" | "description" | "symptoms" | "prevalence"
>;

export type DiseaseForm = Omit<DiseaseView, "id" | "symptoms"> & {symptoms: string[]};

