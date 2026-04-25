export enum LogLevel {
  DEBUG = 'debug',
  INFO = 'info',
  WARN = 'warn',
  ERROR = 'error',
}

export interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  context?: Record<string, unknown>;
  error?: Error;
}

export interface ILogger {
  debug(message: string, context?: Record<string, unknown>): void;
  info(message: string, context?: Record<string, unknown>): void;
  warn(message: string, context?: Record<string, unknown>): void;
  error(message: string, error?: Error, context?: Record<string, unknown>): void;
}

export class ConsoleLogger implements ILogger {
  private createLogEntry(
    level: LogLevel,
    message: string,
    context?: Record<string, unknown>,
    error?: Error
  ): LogEntry {
    return {
      level,
      message,
      timestamp: new Date().toISOString(),
      context,
      error,
    };
  }

  debug(message: string, context?: Record<string, unknown>): void {
    if (process.env.NODE_ENV === 'development') {
      console.debug('[DEBUG]', message, context);
    }
  }

  info(message: string, context?: Record<string, unknown>): void {
    console.info('[INFO]', message, context);
  }

  warn(message: string, context?: Record<string, unknown>): void {
    console.warn('[WARN]', message, context);
  }

  error(message: string, error?: Error, context?: Record<string, unknown>): void {
    console.error('[ERROR]', message, error, context);
  }
}

export class RemoteLogger implements ILogger {
  constructor(private endpoint: string = '/api/logs/frontend') {}

  private async sendLog(entry: LogEntry): Promise<void> {
    try {
      await fetch(this.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry),
      });
    } catch (error) {
      console.error('Failed to send log to remote:', error);
    }
  }

  debug(message: string, context?: Record<string, unknown>): void {
    // Remote logger typically doesn't log debug in production
  }

  info(message: string, context?: Record<string, unknown>): void {
    this.sendLog({
      level: LogLevel.INFO,
      message,
      timestamp: new Date().toISOString(),
      context,
    });
  }

  warn(message: string, context?: Record<string, unknown>): void {
    this.sendLog({
      level: LogLevel.WARN,
      message,
      timestamp: new Date().toISOString(),
      context,
    });
  }

  error(message: string, error?: Error, context?: Record<string, unknown>): void {
    this.sendLog({
      level: LogLevel.ERROR,
      message,
      timestamp: new Date().toISOString(),
      context,
      error,
    });
  }
}

export class CompositeLogger implements ILogger {
  constructor(private loggers: ILogger[]) {}

  debug(message: string, context?: Record<string, unknown>): void {
    this.loggers.forEach((logger) => logger.debug(message, context));
  }

  info(message: string, context?: Record<string, unknown>): void {
    this.loggers.forEach((logger) => logger.info(message, context));
  }

  warn(message: string, context?: Record<string, unknown>): void {
    this.loggers.forEach((logger) => logger.warn(message, context));
  }

  error(message: string, error?: Error, context?: Record<string, unknown>): void {
    this.loggers.forEach((logger) => logger.error(message, error, context));
  }
}

const consoleLogger = new ConsoleLogger();
const remoteLogger = process.env.NODE_ENV === 'production' ? new RemoteLogger() : null;

export const logger: ILogger = remoteLogger
  ? new CompositeLogger([consoleLogger, remoteLogger])
  : consoleLogger;
