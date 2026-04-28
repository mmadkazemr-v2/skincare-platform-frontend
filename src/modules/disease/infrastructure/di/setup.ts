import { container } from '@/core/di/container';
import { mediator } from '@/core/mediator/Mediator';
import { DiseaseRepositoryImpl } from '../repositories/DiseaseRepositoryImpl';
import { GetAllDiseasesQueryHandler } from '../../application/queries/get-all/GetAllDiseasesQuery';
import { GetDiseaseByIdQueryHandler } from '../../application/queries/get-by-id/GetDiseaseByIdQuery';
import { CreateDiseaseCommandHandler } from '../../application/commands';
import { UpdateDiseaseCommandHandler } from '../../application/commands';
import { DeleteDiseaseCommandHandler } from '../../application/commands';

export function setupDiseaseModule() {
  // Register Repository
  const repository = new DiseaseRepositoryImpl();
  container.register('DiseaseRepository', repository);

  // Register Query Handlers
  mediator.registerHandler(
    'GetAllDiseasesQuery',
    new GetAllDiseasesQueryHandler(repository)
  );

  mediator.registerHandler(
    'GetDiseaseByIdQuery',
    new GetDiseaseByIdQueryHandler(repository)
  );

  // Register Command Handlers
  mediator.registerHandler(
    'CreateDiseaseCommand',
    new CreateDiseaseCommandHandler(repository)
  );

  mediator.registerHandler(
    'UpdateDiseaseCommand',
    new UpdateDiseaseCommandHandler(repository)
  );

  mediator.registerHandler(
    'DeleteDiseaseCommand',
    new DeleteDiseaseCommandHandler(repository)
  );
}
