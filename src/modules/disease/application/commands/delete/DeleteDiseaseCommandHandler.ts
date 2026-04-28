import { IRequestHandler } from '@/core/mediator/types';
import { DeleteDiseaseCommand } from './DeleteDiseaseCommand';
import { DiseaseRepository } from '../../../domain/repositories/DiseaseRepository';
import { NotFoundError } from '@/core/errors';

export class DeleteDiseaseCommandHandler implements IRequestHandler<DeleteDiseaseCommand, void> {
  constructor(private repository: DiseaseRepository) {}

  async handle(command: DeleteDiseaseCommand): Promise<void> {
    const existing = await this.repository.findById(command.id);
    if (!existing) {
      throw new NotFoundError(`Disease with id ${command.id} not found`);
    }

    await this.repository.delete(command.id);
  }
}
