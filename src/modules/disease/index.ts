// Domain
export { Disease } from './domain/entities/Disease';
export type { DiseaseProps } from './domain/entities/Disease';
export type { DiseaseRepository } from './domain/repositories/DiseaseRepository';

// Application
export { DiseaseService } from './application/services/DiseaseService';

// Infrastructure
export { diseaseRepository } from './infrastructure/repositories';

// UI
export * from './ui/hooks';
export * from './ui/components';
export * from './ui/pages';
