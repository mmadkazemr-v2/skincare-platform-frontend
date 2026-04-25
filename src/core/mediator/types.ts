export interface IRequest<TResponse = void> {
  readonly requestType: string;
}

export interface IRequestHandler<TRequest extends IRequest<TResponse>, TResponse = void> {
  handle(request: TRequest): Promise<TResponse>;
}

export interface INotification {
  readonly notificationType: string;
}

export interface INotificationHandler<TNotification extends INotification> {
  handle(notification: TNotification): Promise<void>;
}
