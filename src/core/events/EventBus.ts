import { EventCallback, EventMap, EventName } from '@/shared/types/events';

export class EventBus {
  private listeners = new Map<string, Set<EventCallback>>();

  on<K extends EventName>(event: K, callback: EventCallback<EventMap[K]>): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback as EventCallback);

    return () => this.off(event, callback);
  }

  off<K extends EventName>(event: K, callback: EventCallback<EventMap[K]>): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.delete(callback as EventCallback);
    }
  }

  emit<K extends EventName>(event: K, data: EventMap[K]): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.forEach((callback) => callback(data));
    }
  }

  once<K extends EventName>(event: K, callback: EventCallback<EventMap[K]>): void {
    const wrappedCallback = (data: EventMap[K]) => {
      callback(data);
      this.off(event, wrappedCallback as EventCallback<EventMap[K]>);
    };
    this.on(event, wrappedCallback as EventCallback<EventMap[K]>);
  }

  clear(): void {
    this.listeners.clear();
  }

  removeAllListeners(event?: string): void {
    if (event) {
      this.listeners.delete(event);
    } else {
      this.listeners.clear();
    }
  }
}

export const eventBus = new EventBus();
