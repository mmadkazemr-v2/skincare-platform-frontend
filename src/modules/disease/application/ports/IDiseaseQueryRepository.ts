import type {GetAllDiseasesResponse} from "@/modules/disease/application/queries/get-all/GetAllDiseasesResponse";
import type {GetDiseaseByIdResponse} from "@/modules/disease/application/queries/get-by-id/GetDiseaseByIdResponse";

export interface IDiseaseQueryRepository {
    findAll(): Promise<GetAllDiseasesResponse[]>;
    findById(id: string): Promise<GetDiseaseByIdResponse | null>;
    findBySymptom(symptom: string): Promise<GetAllDiseasesResponse[]>;
}
