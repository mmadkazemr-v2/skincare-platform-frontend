export type EventCallback<T = unknown> = (data: T) => void;

export interface EventMap {
  'toast:show': { message: string; type: 'success' | 'error' | 'info' | 'warning' };
  'modal:open': { id: string; props?: Record<string, unknown> };
  'modal:close': { id: string };
  'auth:login': { expertId: string };
  'auth:logout': void;
}

export type EventName = keyof EventMap;
