import { IRequest, IRequestHandler } from '@/core/mediator/types';
import { Disease } from '../../domain/entities/Disease';
import { DiseaseRepository } from '../../domain/repositories/DiseaseRepository';
import { UpdateDiseaseDTO } from '../../api/disease.api';

export class UpdateDiseaseCommand implements IRequest<Disease> {
  readonly requestType = 'UpdateDiseaseCommand';

  constructor(
    public readonly id: string,
    public readonly data: UpdateDiseaseDTO
  ) {}
}

export class UpdateDiseaseCommandHandler implements IRequestHandler<UpdateDiseaseCommand, Disease> {
  constructor(private repository: DiseaseRepository) {}

  async handle(command: UpdateDiseaseCommand): Promise<Disease> {
    return this.repository.update(command.id, command.data as any);
  }
}
