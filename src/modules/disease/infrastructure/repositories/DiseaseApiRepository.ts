import {HttpError} from "@/core/http/errors";
import {diseaseApi} from "@/modules/disease/api";
import type {IDiseaseCommandRepository} from "@/modules/disease/domain/repositories/IDiseaseCommandRepository";
import type {DiseaseAggregate} from "@/modules/disease/domain/aggregates/DiseaseAggregate";
import type {Disease} from "@/modules/disease/domain/entities/Disease";
import {DiseaseMapper} from "@/modules/disease/infrastructure/mappers/DiseaseMapper";
import {
    mapAggregateToUpdateDiseaseDTO,
    mapDiseaseDTOToAggregate,
} from "@/modules/disease/infrastructure/mappers/UpdateDiseaseMapper";

export class DiseaseApiRepository implements IDiseaseCommandRepository {
    async create(disease: Disease): Promise<Disease> {
        const dto = DiseaseMapper.toDTO(disease);

        const response = await diseaseApi.create({
            name: dto.name,
            englishName: dto.englishName,
            category: dto.category,
            prevalence: dto.prevalence,
            description: dto.description,
            symptoms: dto.symptoms,
            causes: dto.causes,
            treatments: dto.treatments,
            prevention: dto.prevention,
            statistics: dto.statistics,
            severity: dto.severity,
            imageUrl: dto.imageUrl,
        });

        return DiseaseMapper.toDomain(response.data);
    }

    async delete(id: string): Promise<void> {
        await diseaseApi.delete(id);
    }

    async findAggregateById(id: string): Promise<DiseaseAggregate | null> {
        try {
            const response = await diseaseApi.getById(id);
            return mapDiseaseDTOToAggregate(response.data);
        } catch (error) {
            if (error instanceof HttpError && error.statusCode === 404) {
                return null;
            }

            throw error;
        }
    }

    async save(disease: DiseaseAggregate): Promise<void> {
        const payload = mapAggregateToUpdateDiseaseDTO(disease);
        await diseaseApi.update(disease.id, payload);
    }
}
