import { IRequestHandler } from '@/core/mediator/types';
import { CreateDiseaseCommand } from './CreateDiseaseCommand';
import { Disease } from '../../../domain/entities/Disease';
import { DiseaseRepository } from '../../../domain/repositories/DiseaseRepository';

export class CreateDiseaseCommandHandler implements IRequestHandler<CreateDiseaseCommand, Disease> {
  constructor(private repository: DiseaseRepository) {}

  async handle(command: CreateDiseaseCommand): Promise<Disease> {
    const disease = Disease.create({
      id: crypto.randomUUID(),
      ...command.data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    return this.repository.create(disease);
  }
}
