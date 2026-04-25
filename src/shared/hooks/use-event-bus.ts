import { useEffect } from 'react';
import { eventBus } from '@/core/events/EventBus';
import { EventCallback, EventMap, EventName } from '@/shared/types/events';

export function useEventBus<K extends EventName>(
  event: K,
  callback: EventCallback<EventMap[K]>
) {
  useEffect(() => {
    const unsubscribe = eventBus.on(event, callback);
    return unsubscribe;
  }, [event, callback]);
}

export function useEventEmitter() {
  return {
    emit: <K extends EventName>(event: K, data: EventMap[K]) => {
      eventBus.emit(event, data);
    },
  };
}
