import type {DiseaseAggregate} from "@/modules/disease/domain/aggregates/DiseaseAggregate";
import type {Disease} from "@/modules/disease/domain/entities/Disease";

export interface IDiseaseCommandRepository {
    create(disease: Disease): Promise<Disease>;
    delete(id: string): Promise<void>;
    findAggregateById(id: string): Promise<DiseaseAggregate | null>;
    save(disease: DiseaseAggregate): Promise<void>;
}
