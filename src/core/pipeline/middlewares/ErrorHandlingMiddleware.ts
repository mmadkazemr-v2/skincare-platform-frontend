import { IPipelineMiddleware } from '../Pipeline';
import { logger } from '../../logging/logger';

export interface ErrorHandlingContext {
  operation: string;
  [key: string]: any;
}

export class ErrorHandlingMiddleware implements IPipelineMiddleware<ErrorHandlingContext> {
  async execute(context: ErrorHandlingContext, next: () => Promise<void>): Promise<void> {
    try {
      await next();
    } catch (error) {
      logger.error(
        `Error in operation: ${context.operation}`,
        error as Error,
        { context }
      );

      throw error;
    }
  }
}
