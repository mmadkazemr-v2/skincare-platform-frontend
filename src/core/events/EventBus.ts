type EventCallback<T = any> = (payload: T) => void;

class EventBus {
    private listeners = new Map<string, Set<EventCallback>>();

    subscribe<T>(event: string, callback: EventCallback<T>) {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, new Set());
        }
        this.listeners.get(event)!.add(callback);

        return () => this.listeners.get(event)!.delete(callback);
    }

    publish<T>(event: string, payload: T) {
        const subscribers = this.listeners.get(event);
        if (!subscribers) return;

        subscribers.forEach(cb => cb(payload));
    }
}

export const eventBus = new EventBus();
