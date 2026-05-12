import { Disease } from '../../domain/entities/Disease';
import {DiseaseDTO} from '../../api/disease.api';

export class DiseaseMapper {
    static toDomain(dto: DiseaseDTO): Disease {
        return Disease.create({
            id: dto.id,
            name: dto.name,
            nameEn: dto.englishName,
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
            createdAt: dto.createdAt,
            updatedAt: dto.updatedAt,
        });
    }

    static toDTO(disease: Disease): DiseaseDTO {
        return disease.toJSON();
    }

    static toDomainList(dtos: DiseaseDTO[]): Disease[] {
        return dtos.map((dto) => this.toDomain(dto));
    }

    static toDTOList(diseases: Disease[]): DiseaseDTO[] {
        return diseases.map((disease) => this.toDTO(disease));
    }
}
