import { IRequest } from '@/core/mediator/types';
import { GetDiseaseByIdResponse } from './GetDiseaseByIdResponse';

export class GetDiseaseByIdQuery implements IRequest<GetDiseaseByIdResponse> {
  readonly requestType = 'GetDiseaseByIdQuery';

  constructor(public readonly id: string) {}
}
