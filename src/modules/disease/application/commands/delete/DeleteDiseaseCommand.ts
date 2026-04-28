import { IRequest } from '@/core/mediator/types';

export class DeleteDiseaseCommand implements IRequest<void> {
  readonly requestType = 'DeleteDiseaseCommand';

  constructor(public readonly id: string) {}
}
