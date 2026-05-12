export interface ConditionUpdatedDomainEvent {
    readonly eventType: "ConditionUpdated";
    readonly diseaseId: string;
    readonly occurredAt: string;
    readonly updatedByExpertId?: string;
}
