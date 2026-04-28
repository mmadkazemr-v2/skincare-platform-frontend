import { IRequest } from '@/core/mediator/types';
import { Disease } from '../../../domain/entities/Disease';
import { UpdateDiseaseDTO } from '../../../api/disease.api';

export class UpdateDiseaseCommand implements IRequest<Disease> {
  readonly requestType = 'UpdateDiseaseCommand';

  constructor(
    public readonly id: string,
    public readonly data: UpdateDiseaseDTO
  ) {}
}
