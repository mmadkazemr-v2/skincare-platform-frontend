import { IRequestHandler } from '@/core/mediator/types';
import { DeleteDiseaseCommand } from './DeleteDiseaseCommand';
import type { IDiseaseCommandRepository } from '@/modules/disease/domain/repositories/IDiseaseCommandRepository';
import { NotFoundError } from '@/core/errors';

export class DeleteDiseaseCommandHandler implements IRequestHandler<DeleteDiseaseCommand, void> {
  constructor(private repository: IDiseaseCommandRepository) {}

  async handle(command: DeleteDiseaseCommand): Promise<void> {
    const existing = await this.repository.findAggregateById(command.id);
    if (!existing) {
      throw new NotFoundError(`Disease with id ${command.id} not found`);
    }

    await this.repository.delete(command.id);
  }
}
