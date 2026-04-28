import { IRequestHandler } from '@/core/mediator/types';
import { UpdateDiseaseCommand } from './UpdateDiseaseCommand';
import { Disease } from '../../../domain/entities/Disease';
import { DiseaseRepository } from '../../../domain/repositories/DiseaseRepository';
import { NotFoundError } from '@/core/errors';

export class UpdateDiseaseCommandHandler implements IRequestHandler<UpdateDiseaseCommand, Disease> {
  constructor(private repository: DiseaseRepository) {}

  async handle(command: UpdateDiseaseCommand): Promise<Disease> {
    const existing = await this.repository.findById(command.id);
    if (!existing) {
      throw new NotFoundError(`Disease with id ${command.id} not found`);
    }

    const updated = Disease.create({
      ...existing.toJSON(),
      ...command.data,
      updatedAt: new Date().toISOString(),
    });

    return this.repository.update(command.id, updated);
  }
}
