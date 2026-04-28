export type Gender = "female" | "male" | "other";

export type SkinType = "normal" | "dry" | "oily" | "combination" | "sensitive";

export type SessionStatus = "scheduled" | "in_progress" | "completed";

export type SeverityLevel = "mild" | "moderate" | "severe";

export type SymptomSeverity = 0 | 1 | 2 | 3 | 4 | 5;

export type ConditionSource = "suggested" | "manual";

export interface ExpertProfile {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
}

export interface ExpertSession {
  token: string;
  expertId: string;
  createdAt: string;
  expiresAt: string;
}

export interface ClientProfile {
  id: string;
  fullName: string;
  age: number;
  gender: Gender;
  phone: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SkinFeatureRecord {
  id: string;
  clientId: string;
  key: string;
  hasFeature: boolean;
  intensity: number;
  recordedAt: string;
}

export interface SkinProfileSnapshot {
  clientId: string;
  skinType: SkinType;
  updatedAt: string;
}

export interface SymptomRecord {
  id: string;
  clientId: string;
  symptom: string;
  severity: SymptomSeverity;
  active: boolean;
  recordedAt: string;
}

export interface ConditionDefinition {
  id: string;
  name: string;
  category: string;
  relatedSymptoms: string[];
  relatedSkinFeatures: string[];
  treatmentDurationDays: number;
}

export interface ConditionSuggestion {
  conditionId: string;
  conditionName: string;
  matchPercent: number;
}

export interface ConfirmedCondition {
  id: string;
  clientId: string;
  conditionId: string;
  conditionName: string;
  severity: SeverityLevel;
  source: ConditionSource;
  confirmedAt: string;
}

export interface DeviceDefinition {
  id: string;
  name: string;
  costPerUse: number;
}

export interface ProcedureDefinition {
  id: string;
  name: string;
  deviceId?: string;
  cost: number;
}

export interface TreatmentDefinition {
  id: string;
  name: string;
  relatedConditionIds: string[];
  homeCareGuide: string;
  procedureIds: string[];
}

export interface SessionScenario {
  index: number;
  procedureIds: string[];
  notes?: string;
}

export interface TreatmentPackage {
  id: string;
  name: string;
  sessionsCount: number;
  sessionIntervalDays: number;
  sessionScenarios: SessionScenario[];
  includedProcedureIds: string[];
}

export interface ClientTreatmentPlan {
  id: string;
  clientId: string;
  packageId: string;
  sessionsCount: number;
  sessionIntervalDays: number;
  scenarios: SessionScenario[];
  discountAmount: number;
  createdAt: string;
}

export interface PricingBreakdown {
  sessionCosts: { sessionIndex: number; amount: number }[];
  subtotal: number;
  discountAmount: number;
  total: number;
}

export interface SessionExecution {
  performedProcedureIds: string[];
  notes: string;
}

export interface TreatmentSession {
  id: string;
  planId: string;
  clientId: string;
  sessionIndex: number;
  scheduledFor: string;
  status: SessionStatus;
  performedProcedureIds: string[];
  notes?: string;
  beforePhotoUrls: string[];
  afterPhotoUrls: string[];
  completedAt?: string;
}

export interface HomeCareRoutineItem {
  id: string;
  clientId: string;
  title: string;
  instructions: string;
  frequency: string;
}

export interface HomeCareAction {
  id: string;
  clientId: string;
  routineItemId: string;
  date: string;
  completed: boolean;
  note?: string;
  photoUrl?: string;
}

export interface ProgressReport {
  clientId: string;
  periodStart: string;
  periodEnd: string;
  symptomTrendScore: number;
  adherenceScore: number;
  overallProgressScore: number;
  summary: string;
}

export interface NotificationRecord {
  id: string;
  clientId: string;
  type: "session_reminder" | "homecare_reminder";
  payload: string;
  sentAt: string;
}

export interface MediaAsset {
  id: string;
  clientId: string;
  source: "session_before" | "session_after" | "homecare";
  url: string;
  createdAt: string;
}

export interface DomainEvent {
  id: string;
  clientId: string;
  type: string;
  payload: Record<string, unknown>;
  createdAt: string;
}

export interface ClientTimeline {
  client: ClientProfile;
  skinProfile?: SkinProfileSnapshot;
  symptoms: SymptomRecord[];
  confirmedConditions: ConfirmedCondition[];
  sessions: TreatmentSession[];
  homeCareActions: HomeCareAction[];
  media: MediaAsset[];
  events: DomainEvent[];
}

export interface RebuiltClientState {
  clientId: string;
  totalEvents: number;
  latestSkinType?: SkinType;
  activeSymptoms: string[];
  confirmedConditionNames: string[];
  completedSessions: number;
}

export interface ClinicDashboardSnapshot {
  expert: ExpertProfile;
  clientsCount: number;
  activePlansCount: number;
  sessionsScheduledCount: number;
  sessionsCompletedCount: number;
}
