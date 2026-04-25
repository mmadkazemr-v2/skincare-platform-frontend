import { Disease } from '../entities/Disease';

export interface DiseaseRepository {
  findAll(): Promise<Disease[]>;
  findById(id: string): Promise<Disease | null>;
  findBySymptom(symptom: string): Promise<Disease[]>;
  create(disease: Disease): Promise<Disease>;
  update(id: string, disease: Partial<Disease>): Promise<Disease>;
  delete(id: string): Promise<void>;
}
