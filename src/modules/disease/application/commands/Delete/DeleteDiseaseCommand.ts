import { IRequest, IRequestHandler } from '@/core/mediator/types';
import { DiseaseRepository } from '../../domain/repositories/DiseaseRepository';

export class DeleteDiseaseCommand implements IRequest<void> {
  readonly requestType = 'DeleteDiseaseCommand';

  constructor(public readonly id: string) {}
}

export class DeleteDiseaseCommandHandler implements IRequestHandler<DeleteDiseaseCommand, void> {
  constructor(private repository: DiseaseRepository) {}

  async handle(command: DeleteDiseaseCommand): Promise<void> {
    await this.repository.delete(command.id);
  }
}
