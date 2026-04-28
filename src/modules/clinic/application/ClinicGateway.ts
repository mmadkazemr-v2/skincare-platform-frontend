import {
  ClinicDashboardSnapshot,
  ClientProfile,
  ClientTimeline,
  ClientTreatmentPlan,
  ConditionDefinition,
  ConditionSuggestion,
  ConfirmedCondition,
  DeviceDefinition,
  DomainEvent,
  ExpertSession,
  HomeCareAction,
  HomeCareRoutineItem,
  MediaAsset,
  PricingBreakdown,
  ProcedureDefinition,
  ProgressReport,
  RebuiltClientState,
  SessionExecution,
  SkinFeatureRecord,
  SkinType,
  SymptomRecord,
  SymptomSeverity,
  TreatmentPackage,
  TreatmentSession,
  SeverityLevel,
} from "../domain/types";

export interface ClinicGateway {
  loginExpert(identifier: string, password: string): Promise<ExpertSession>;
  loginClient(phone: string, otp: string): Promise<{ clientId: string }>;

  getDashboard(): Promise<ClinicDashboardSnapshot>;

  listClients(): Promise<ClientProfile[]>;
  createClient(input: Omit<ClientProfile, "id" | "createdAt" | "updatedAt">): Promise<ClientProfile>;
  updateClient(clientId: string, patch: Partial<Omit<ClientProfile, "id" | "createdAt">>): Promise<ClientProfile>;
  getClientTimeline(clientId: string): Promise<ClientTimeline>;

  setSkinType(clientId: string, skinType: SkinType): Promise<void>;
  upsertSkinFeature(
    clientId: string,
    input: Omit<SkinFeatureRecord, "id" | "clientId" | "recordedAt">
  ): Promise<SkinFeatureRecord>;
  listSkinFeatures(clientId: string): Promise<SkinFeatureRecord[]>;

  addSymptom(
    clientId: string,
    input: Omit<SymptomRecord, "id" | "clientId" | "recordedAt" | "active">
  ): Promise<SymptomRecord>;
  updateSymptom(clientId: string, symptomId: string, severity: SymptomSeverity): Promise<SymptomRecord>;
  removeSymptom(clientId: string, symptomId: string): Promise<void>;
  listSymptoms(clientId: string): Promise<SymptomRecord[]>;

  calculateConditionMatch(clientId: string): Promise<ConditionSuggestion[]>;
  confirmCondition(
    clientId: string,
    conditionId: string,
    severity: SeverityLevel
  ): Promise<ConfirmedCondition>;
  addManualCondition(clientId: string, conditionName: string, severity: SeverityLevel): Promise<ConfirmedCondition>;
  listConfirmedConditions(clientId: string): Promise<ConfirmedCondition[]>;

  listConditions(): Promise<ConditionDefinition[]>;
  createCondition(input: Omit<ConditionDefinition, "id">): Promise<ConditionDefinition>;
  updateCondition(conditionId: string, patch: Partial<Omit<ConditionDefinition, "id">>): Promise<ConditionDefinition>;

  listDevices(): Promise<DeviceDefinition[]>;
  upsertDevice(input: Partial<DeviceDefinition> & Pick<DeviceDefinition, "name" | "costPerUse">): Promise<DeviceDefinition>;

  listProcedures(): Promise<ProcedureDefinition[]>;
  upsertProcedure(
    input: Partial<ProcedureDefinition> & Pick<ProcedureDefinition, "name" | "cost">
  ): Promise<ProcedureDefinition>;

  createTreatment(input: {
    name: string;
    relatedConditionIds: string[];
    homeCareGuide: string;
    procedureIds: string[];
  }): Promise<{ id: string }>;

  createTreatmentPackage(input: Omit<TreatmentPackage, "id">): Promise<TreatmentPackage>;
  assignPackageToClient(clientId: string, packageId: string): Promise<ClientTreatmentPlan>;
  generateTreatmentPlan(clientId: string): Promise<ClientTreatmentPlan>;
  getClientPlan(clientId: string): Promise<ClientTreatmentPlan | null>;

  calculateSessionCost(planId: string, sessionIndex: number): Promise<number>;
  applyDiscount(planId: string, discountAmount: number): Promise<PricingBreakdown>;
  getPlanPricing(planId: string): Promise<PricingBreakdown>;

  scheduleSession(planId: string, sessionIndex: number, scheduledFor: string): Promise<TreatmentSession>;
  executeSession(sessionId: string, execution: SessionExecution): Promise<TreatmentSession>;
  uploadSessionPhotos(
    sessionId: string,
    payload: { beforePhotoUrls?: string[]; afterPhotoUrls?: string[] }
  ): Promise<TreatmentSession>;
  completeSession(sessionId: string): Promise<TreatmentSession>;
  listSessions(clientId: string): Promise<TreatmentSession[]>;

  defineHomeCareRoutine(clientId: string, routines: Omit<HomeCareRoutineItem, "id" | "clientId">[]): Promise<HomeCareRoutineItem[]>;
  viewHomeCarePlan(clientId: string): Promise<HomeCareRoutineItem[]>;
  registerHomeCareAction(
    clientId: string,
    input: Omit<HomeCareAction, "id" | "clientId">
  ): Promise<HomeCareAction>;
  uploadHomeCarePhoto(actionId: string, photoUrl: string): Promise<HomeCareAction>;

  trackProgress(clientId: string): Promise<ProgressReport>;
  viewProgressTimeline(clientId: string): Promise<ProgressReport[]>;

  sendSessionReminder(sessionId: string): Promise<void>;
  sendHomeCareReminder(clientId: string): Promise<void>;

  storeClientImage(clientId: string, source: MediaAsset["source"], url: string): Promise<MediaAsset>;
  viewImageHistory(clientId: string): Promise<MediaAsset[]>;

  getEvents(clientId: string): Promise<DomainEvent[]>;
  rebuildClientState(clientId: string): Promise<RebuiltClientState>;

  resetMockData(): Promise<void>;
}
