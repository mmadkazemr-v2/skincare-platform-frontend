import { IPipelineMiddleware } from '../Pipeline';
import { logger } from '../../logging/logger';

export interface PerformanceContext {
  operation: string;
  startTime?: number;
  [key: string]: any;
}

export class PerformanceMiddleware implements IPipelineMiddleware<PerformanceContext> {
  constructor(private thresholdMs: number = 1000) {}

  async execute(context: PerformanceContext, next: () => Promise<void>): Promise<void> {
    context.startTime = Date.now();

    await next();

    const duration = Date.now() - context.startTime;

    if (duration > this.thresholdMs) {
      logger.warn(`Slow operation detected: ${context.operation}`, {
        duration,
        threshold: this.thresholdMs,
      });
    }
  }
}
