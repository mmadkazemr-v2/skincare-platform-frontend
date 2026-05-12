import { IRequest } from '@/core/mediator/types';
import { Disease } from '@/modules/disease/domain/entities/Disease';
import { CreateDiseaseDTO } from '@/modules/disease/api';

export class CreateDiseaseCommand implements IRequest<Disease> {
  readonly requestType = 'CreateDiseaseCommand';

  constructor(public readonly data: CreateDiseaseDTO) {}
}
