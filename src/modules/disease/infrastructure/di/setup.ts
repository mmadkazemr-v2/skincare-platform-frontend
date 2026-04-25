import { container } from '@/core/di/container';
import { mediator } from '@/core/mediator/Mediator';
import { DiseaseRepositoryImpl } from '../repositories/DiseaseRepositoryImpl';
import { GetAllDiseasesQueryHandler } from '../../application/queries/GetAllDiseasesQuery';
import { GetDiseaseByIdQueryHandler } from '../../application/queries/GetDiseaseByIdQuery';
import { CreateDiseaseCommandHandler } from '../../application/commands/CreateDiseaseCommand';
import { UpdateDiseaseCommandHandler } from '../../application/commands/UpdateDiseaseCommand';
import { DeleteDiseaseCommandHandler } from '../../application/commands/DeleteDiseaseCommand';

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
