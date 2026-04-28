import { IRequest, IRequestHandler } from '@/core/mediator/types';
import { Disease } from '@/modules/disease';
import { DiseaseRepository } from '@/modules/disease';

export class GetAllDiseasesQuery implements IRequest<Disease[]> {
  readonly requestType = 'GetAllDiseasesQuery';
}

export class GetAllDiseasesQueryHandler implements IRequestHandler<GetAllDiseasesQuery, Disease[]> {
  constructor(private repository: DiseaseRepository) {}

  async handle(query: GetAllDiseasesQuery): Promise<Disease[]> {
    return this.repository.findAll();
  }
}
