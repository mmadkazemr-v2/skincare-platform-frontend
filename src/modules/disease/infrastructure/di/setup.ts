import {container} from '@/core/di/container';
import {mediator} from '@/core/mediator/Mediator';
import {DiseaseQueryRepositoryImpl, diseaseQueryRepository} from '../repositories/DiseaseQueryRepositoryImpl';
import {DiseaseApiRepository} from '../repositories/DiseaseApiRepository';
import {DiseaseMockRepository} from '../mock';
import {GetAllDiseasesQueryHandler} from '../../application/queries/get-all/GetAllDiseasesQueryHandler';
import {GetDiseaseByIdQueryHandler} from '../../application/queries/get-by-id/GetDiseaseByIdQueryHandler';
import {
  CreateDiseaseCommandHandler,
  DeleteDiseaseCommandHandler,
  UpdateDiseaseCommandHandler,
} from '../../application/commands';
import type {IDiseaseCommandRepository} from "@/modules/disease/domain/repositories/IDiseaseCommandRepository";
import type {IDiseaseQueryRepository} from "@/modules/disease/application/ports/IDiseaseQueryRepository";

let isDiseaseModuleInitialized = false;

export function setupDiseaseModule() {
  if (isDiseaseModuleInitialized) return;

  const shouldUseApiRepository = process.env.NEXT_PUBLIC_DISEASE_DATA_SOURCE === 'api';

  // Register Repositories
  const queryRepository: IDiseaseQueryRepository = shouldUseApiRepository
    ? new DiseaseQueryRepositoryImpl()
    : new DiseaseMockRepository();
  const commandRepository: IDiseaseCommandRepository = shouldUseApiRepository
    ? new DiseaseApiRepository()
    : new DiseaseMockRepository();

  container.register('DiseaseQueryRepository', queryRepository);
  container.register('DiseaseQueryRepositoryDefault', diseaseQueryRepository);
  container.register('DiseaseCommandRepository', commandRepository);

  // Register Query Handlers
  mediator.registerHandler(
    'GetAllDiseasesQuery',
    new GetAllDiseasesQueryHandler(queryRepository)
  );

  mediator.registerHandler(
    'GetDiseaseByIdQuery',
    new GetDiseaseByIdQueryHandler(queryRepository)
  );

  // Register Command Handlers
  mediator.registerHandler(
    'CreateDiseaseCommand',
    new CreateDiseaseCommandHandler(commandRepository)
  );

  mediator.registerHandler(
    'UpdateDiseaseCommand',
    new UpdateDiseaseCommandHandler(commandRepository)
  );

  mediator.registerHandler(
    'DeleteDiseaseCommand',
    new DeleteDiseaseCommandHandler(commandRepository)
  );

  isDiseaseModuleInitialized = true;
}
