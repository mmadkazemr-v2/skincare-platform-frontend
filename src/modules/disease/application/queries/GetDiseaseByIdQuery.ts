import { IRequest, IRequestHandler } from '@/core/mediator/types';
import { Disease } from '../../domain/entities/Disease';
import { DiseaseRepository } from '../../domain/repositories/DiseaseRepository';
import { NotFoundError } from '@/core/errors';

export class GetDiseaseByIdQuery implements IRequest<Disease> {
  readonly requestType = 'GetDiseaseByIdQuery';

  constructor(public readonly id: string) {}
}

export class GetDiseaseByIdQueryHandler implements IRequestHandler<GetDiseaseByIdQuery, Disease> {
  constructor(private repository: DiseaseRepository) {}

  async handle(query: GetDiseaseByIdQuery): Promise<Disease> {
    const disease = await this.repository.findById(query.id);
    
    if (!disease) {
      throw new NotFoundError(`Disease with id ${query.id} not found`);
    }

    return disease;
  }
}
