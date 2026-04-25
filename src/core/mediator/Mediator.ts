import { IRequest, IRequestHandler, INotification, INotificationHandler } from './types';

export class Mediator {
  private handlers = new Map<string, IRequestHandler<any, any>>();
  private notificationHandlers = new Map<string, INotificationHandler<any>[]>();

  registerHandler<TRequest extends IRequest<TResponse>, TResponse>(
    requestType: string,
    handler: IRequestHandler<TRequest, TResponse>
  ): void {
    this.handlers.set(requestType, handler);
  }

  registerNotificationHandler<TNotification extends INotification>(
    notificationType: string,
    handler: INotificationHandler<TNotification>
  ): void {
    const handlers = this.notificationHandlers.get(notificationType) || [];
    handlers.push(handler);
    this.notificationHandlers.set(notificationType, handlers);
  }

  async send<TResponse>(request: IRequest<TResponse>): Promise<TResponse> {
    const handler = this.handlers.get(request.requestType);

    if (!handler) {
      throw new Error(`No handler registered for request type: ${request.requestType}`);
    }

    return handler.handle(request);
  }

  async publish<TNotification extends INotification>(
    notification: TNotification
  ): Promise<void> {
    const handlers = this.notificationHandlers.get(notification.notificationType) || [];

    await Promise.all(handlers.map((handler) => handler.handle(notification)));
  }
}

export const mediator = new Mediator();
