export interface ICommand<TResponse = void> {}

export interface IQuery<TResponse> {}

export type Handler<TRequest, TResponse> = (
    request: TRequest
) => Promise<TResponse>;
