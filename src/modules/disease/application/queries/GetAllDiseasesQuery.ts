import { IRequest, IRequestHandler } from '@/core/mediator/types';
import { Disease } from '../../domain/entities/Disease';
import { DiseaseRepository } from '../../domain/repositories/DiseaseRepository';

export class GetAllDiseasesQuery implements IRequest<Disease[]> {
  readonly requestType = 'GetAllDiseasesQuery';
}

export class GetAllDiseasesQueryHandler implements IRequestHandler<GetAllDiseasesQuery, Disease[]> {
  constructor(private repository: DiseaseRepository) {}

  async handle(query: GetAllDiseasesQuery): Promise<Disease[]> {
    return this.repository.findAll();
  }
}
