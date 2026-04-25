import { Disease } from '../../domain/entities/Disease';
import { DiseaseRepository } from '../../domain/repositories/DiseaseRepository';
import { diseaseApi } from '../../api/disease.api';
import { DiseaseMapper } from '../mappers/DiseaseMapper';

export class DiseaseRepositoryImpl implements DiseaseRepository {
  async findAll(): Promise<Disease[]> {
    const response = await diseaseApi.getAll();
    return DiseaseMapper.toDomainList(response.data);
  }

  async findById(id: string): Promise<Disease | null> {
    try {
      const response = await diseaseApi.getById(id);
      return DiseaseMapper.toDomain(response.data);
    } catch {
      return null;
    }
  }

  async findBySymptom(symptom: string): Promise<Disease[]> {
    const diseases = await this.findAll();
    return diseases.filter((disease) => disease.hasSymptom(symptom));
  }

  async create(disease: Disease): Promise<Disease> {
    const dto = DiseaseMapper.toDTO(disease);
    const response = await diseaseApi.create(dto);
    return DiseaseMapper.toDomain(response.data);
  }

  async update(id: string, disease: Partial<Disease>): Promise<Disease> {
    const response = await diseaseApi.update(id, disease as any);
    return DiseaseMapper.toDomain(response.data);
  }

  async delete(id: string): Promise<void> {
    await diseaseApi.delete(id);
  }
}

export const diseaseRepository = new DiseaseRepositoryImpl();
