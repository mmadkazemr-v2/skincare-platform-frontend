// Domain
export { Disease } from './domain/entities/Disease';
export type {
  DiseaseProps,
  DiseaseSeverity,
  DiseaseStatistics,
  DiseaseTreatment,
} from './domain/entities/Disease';
export type { IDiseaseCommandRepository } from './domain/repositories/IDiseaseCommandRepository';
export { DiseaseAggregate } from './domain/aggregates/DiseaseAggregate';
export type { DiseaseState, UpdateDiseaseInput } from './domain/aggregates/DiseaseAggregate';
export {
  DiseaseDomainError,
  DiseaseNotFoundError,
  InvalidDiseaseNameError,
  InvalidDiseaseCategoryError,
  InvalidTreatmentDurationError,
} from './domain/errors/DiseaseErrors';
export type { ConditionUpdatedDomainEvent } from './domain/events/ConditionUpdatedDomainEvent';
export type { IDiseaseQueryRepository } from './application/ports/IDiseaseQueryRepository';
export {
  UpdateDiseaseCommand,
  type UpdateDiseaseCommandProps,
} from './application/commands/update/UpdateDiseaseCommand';
export type { UpdateDiseaseResult } from './application/commands/update/UpdateDiseaseResult';
export {
  CreateDiseaseCommand,
  CreateDiseaseCommandHandler,
  DeleteDiseaseCommand,
  DeleteDiseaseCommandHandler,
  UpdateDiseaseCommandHandler,
} from './application/commands';

// Infrastructure
export { DiseaseApiRepository, diseaseQueryRepository, DiseaseQueryRepositoryImpl } from './infrastructure/repositories';
export { setupDiseaseModule } from './infrastructure/di/setup';

// UI
export * from './ui/hooks';
export * from './ui/components';
export * from './ui/pages';
