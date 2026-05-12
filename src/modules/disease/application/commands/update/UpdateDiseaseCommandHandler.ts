import type {IRequestHandler} from "@/core/mediator/types";
import type {IDiseaseCommandRepository} from "@/modules/disease/domain/repositories/IDiseaseCommandRepository";
import {DiseaseNotFoundError} from "@/modules/disease/domain/errors/DiseaseErrors";
import {UpdateDiseaseCommand} from "./UpdateDiseaseCommand";
import type {UpdateDiseaseResult} from "./UpdateDiseaseResult";

export class UpdateDiseaseCommandHandler
    implements IRequestHandler<UpdateDiseaseCommand, UpdateDiseaseResult>
{
    constructor(private readonly diseaseRepository: IDiseaseCommandRepository) {}

    async handle(command: UpdateDiseaseCommand): Promise<UpdateDiseaseResult> {
        const disease = await this.diseaseRepository.findAggregateById(command.props.id);

        if (!disease) {
            throw new DiseaseNotFoundError(command.props.id);
        }

        disease.update({
            name: command.props.name,
            category: command.props.category,
            description: command.props.description,
            relatedSymptomIds: command.props.relatedSymptomIds,
            relatedSkinFeatureIds: command.props.relatedSkinFeatureIds,
            suggestedTreatmentIds: command.props.suggestedTreatmentIds,
            treatmentDurationInDays: command.props.treatmentDurationInDays,
            isActive: command.props.isActive,
            updatedByExpertId: command.props.requestedByExpertId,
        });

        await this.diseaseRepository.save(disease);

        return {
            id: disease.id,
            success: true,
        };
    }
}
