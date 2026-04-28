import {Disease,} from '@/modules/disease';
import {DiseaseDTO} from '../../api/disease.api';

export class DiseaseMapper {
    static toDomain(dto: DiseaseDTO): Disease {
        return Disease.create({
            id: dto.id,
            name: dto.name,
            description: dto.description,
            symptoms: dto.symptoms,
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
