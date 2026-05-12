import { IRequestHandler } from '@/core/mediator/types';
import { CreateDiseaseCommand } from './CreateDiseaseCommand';
import { Disease } from '@/modules/disease/domain/entities/Disease';
import type { IDiseaseCommandRepository } from '@/modules/disease/domain/repositories/IDiseaseCommandRepository';

const generateDiseaseId = () => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }

  return `disease_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
};

export class CreateDiseaseCommandHandler implements IRequestHandler<CreateDiseaseCommand, Disease> {
  constructor(private repository: IDiseaseCommandRepository) {}

  async handle(command: CreateDiseaseCommand): Promise<Disease> {
    const disease = Disease.create({
      id: generateDiseaseId(),
      name: command.data.name,
      nameEn: command.data.englishName,
      category: command.data.category,
      prevalence: command.data.prevalence,
      description: command.data.description,
      symptoms: command.data.symptoms,
      causes: command.data.causes,
      treatments: command.data.treatments,
      prevention: command.data.prevention,
      statistics: command.data.statistics,
      severity: command.data.severity,
      imageUrl: command.data.imageUrl,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    return this.repository.create(disease);
  }
}
