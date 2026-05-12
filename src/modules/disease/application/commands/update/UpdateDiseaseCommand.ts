import type {IRequest} from "@/core/mediator/types";
import type {UpdateDiseaseResult} from "./UpdateDiseaseResult";

export type UpdateDiseaseCommandProps = {
    id: string;
    name: string;
    category: string;
    description: string;
    relatedSymptomIds: string[];
    relatedSkinFeatureIds: string[];
    suggestedTreatmentIds: string[];
    treatmentDurationInDays: number;
    isActive: boolean;
    requestedByExpertId?: string;
};

export class UpdateDiseaseCommand implements IRequest<UpdateDiseaseResult> {
    readonly requestType = "UpdateDiseaseCommand";

    constructor(public readonly props: UpdateDiseaseCommandProps) {}
}
