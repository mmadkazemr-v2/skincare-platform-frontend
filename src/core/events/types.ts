export interface DomainEvent {
  eventType: string;
  occurredOn: Date;
  aggregateId: string;
}

export interface EventHandler<T extends DomainEvent> {
  handle(event: T): Promise<void>;
}

export interface EventPublisher {
  publish<T extends DomainEvent>(event: T): Promise<void>;
}

export interface EventSubscriber {
  subscribe<T extends DomainEvent>(
    eventType: string,
    handler: EventHandler<T>
  ): void;
}
