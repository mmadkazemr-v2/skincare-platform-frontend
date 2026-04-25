import { IPipelineMiddleware } from '../Pipeline';
import { logger } from '../../logging/logger';

export interface LoggingContext {
  operation: string;
  startTime?: number;
  [key: string]: any;
}

export class LoggingMiddleware implements IPipelineMiddleware<LoggingContext> {
  async execute(context: LoggingContext, next: () => Promise<void>): Promise<void> {
    context.startTime = Date.now();
    
    logger.debug(`Starting operation: ${context.operation}`);

    try {
      await next();
      
      const duration = Date.now() - context.startTime;
      logger.debug(`Completed operation: ${context.operation}`, { duration });
    } catch (error) {
      const duration = Date.now() - context.startTime;
      logger.error(
        `Failed operation: ${context.operation}`,
        error as Error,
        { duration }
      );
      throw error;
    }
  }
}
