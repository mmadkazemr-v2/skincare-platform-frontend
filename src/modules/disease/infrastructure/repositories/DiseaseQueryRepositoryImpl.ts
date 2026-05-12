import {diseaseApi} from "@/modules/disease/api";
import {GetDiseaseByIdResponse} from "@/modules/disease/application/queries/get-by-id/GetDiseaseByIdResponse";
import {GetAllDiseasesResponse} from "@/modules/disease/application/queries/get-all/GetAllDiseasesResponse";
import {IDiseaseQueryRepository} from "@/modules/disease/application/ports/IDiseaseQueryRepository";
import {DiseaseMapper} from "@/modules/disease/infrastructure/mappers/DiseaseMapper";

export class DiseaseQueryRepositoryImpl implements IDiseaseQueryRepository {

    async findAll(): Promise<GetAllDiseasesResponse[]> {
        const response = await diseaseApi.getAll();
        return DiseaseMapper.toDomainList(response.data);
    }

    async findById(id: string): Promise<GetDiseaseByIdResponse | null> {
        try {
            const response = await diseaseApi.getById(id);
            return {
                id: response.data.id,
                name: response.data.name,
                englishName: response.data.englishName,
                category: response.data.category,
                description: response.data.description,
                severity: response.data.severity,
                imageUrl: response.data.imageUrl,
                prevalence: response.data.prevalence
            };
        } catch {
            return null;
        }
    }

    async findBySymptom(symptom: string): Promise<GetAllDiseasesResponse[]> {
        const all = await this.findAll();
        return all.filter(item =>
            item.name.includes(symptom) ||
            item.category.includes(symptom)
        );
    }
}

export const diseaseQueryRepository = new DiseaseQueryRepositoryImpl();
