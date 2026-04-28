import { ClinicGateway } from "@/modules/clinic";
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
  ExpertProfile,
  ExpertSession,
  HomeCareAction,
  HomeCareRoutineItem,
  MediaAsset,
  PricingBreakdown,
  ProcedureDefinition,
  ProgressReport,
  RebuiltClientState,
  SessionExecution,
  SessionScenario,
  SeverityLevel,
  SkinFeatureRecord,
  SkinProfileSnapshot,
  SkinType,
  SymptomRecord,
  SymptomSeverity,
  TreatmentDefinition,
  TreatmentPackage,
  TreatmentSession,
} from "../../domain/types";

interface MockDb {
  experts: ExpertProfile[];
  clients: ClientProfile[];
  sessions: ExpertSession[];
  skinProfiles: SkinProfileSnapshot[];
  skinFeatures: SkinFeatureRecord[];
  symptoms: SymptomRecord[];
  conditions: ConditionDefinition[];
  confirmedConditions: ConfirmedCondition[];
  devices: DeviceDefinition[];
  procedures: ProcedureDefinition[];
  treatments: TreatmentDefinition[];
  packages: TreatmentPackage[];
  plans: ClientTreatmentPlan[];
  treatmentSessions: TreatmentSession[];
  homeCareRoutines: HomeCareRoutineItem[];
  homeCareActions: HomeCareAction[];
  progressReports: ProgressReport[];
  notifications: {
    id: string;
    clientId: string;
    type: "session_reminder" | "homecare_reminder";
    payload: string;
    sentAt: string;
  }[];
  media: MediaAsset[];
  events: DomainEvent[];
}

const STORAGE_KEY = "clinic_mock_db_v1";

const nowIso = () => new Date().toISOString();

const addDaysIso = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString();
};

const makeId = (prefix: string) =>
  `${prefix}_${Math.random().toString(36).slice(2, 8)}_${Date.now().toString(36)}`;

const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

const wait = async <T,>(value: T, timeout = 120): Promise<T> => {
  await new Promise((resolve) => setTimeout(resolve, timeout));
  return clone(value);
};

const inBrowser = () => typeof window !== "undefined";

const createSeedDb = (): MockDb => {
  const createdAt = nowIso();

  const expert: ExpertProfile = {
    id: "expert_1",
    fullName: "Dr. Sara Ahmadi",
    phone: "09120000000",
    email: "expert@skinlab.local",
  };

  const client: ClientProfile = {
    id: "client_1",
    fullName: "آوا رضایی",
    age: 27,
    gender: "female",
    phone: "09121111111",
    notes: "first visit for inflammatory acne",
    createdAt,
    updatedAt: createdAt,
  };

  const skinProfiles: SkinProfileSnapshot[] = [
    {
      clientId: client.id,
      skinType: "oily",
      updatedAt: createdAt,
    },
  ];

  const skinFeatures: SkinFeatureRecord[] = [
    {
      id: "feature_1",
      clientId: client.id,
      key: "acne_prone",
      hasFeature: true,
      intensity: 78,
      recordedAt: createdAt,
    },
    {
      id: "feature_2",
      clientId: client.id,
      key: "sensitivity",
      hasFeature: true,
      intensity: 48,
      recordedAt: createdAt,
    },
  ];

  const symptoms: SymptomRecord[] = [
    {
      id: "symptom_1",
      clientId: client.id,
      symptom: "acne",
      severity: 4,
      active: true,
      recordedAt: createdAt,
    },
    {
      id: "symptom_2",
      clientId: client.id,
      symptom: "redness",
      severity: 2,
      active: true,
      recordedAt: createdAt,
    },
  ];

  const conditions: ConditionDefinition[] = [
    {
      id: "condition_1",
      name: "Acne Vulgaris",
      category: "inflammatory",
      relatedSymptoms: ["acne", "redness", "comedones"],
      relatedSkinFeatures: ["acne_prone", "oily_skin"],
      treatmentDurationDays: 112,
    },
    {
      id: "condition_2",
      name: "Eczema",
      category: "barrier",
      relatedSymptoms: ["itching", "redness", "dryness"],
      relatedSkinFeatures: ["sensitivity", "dry_skin"],
      treatmentDurationDays: 84,
    },
    {
      id: "condition_3",
      name: "Rosacea",
      category: "vascular",
      relatedSymptoms: ["redness", "flushing"],
      relatedSkinFeatures: ["sensitivity"],
      treatmentDurationDays: 90,
    },
  ];

  const confirmedConditions: ConfirmedCondition[] = [
    {
      id: "confirmed_1",
      clientId: client.id,
      conditionId: "condition_1",
      conditionName: "Acne Vulgaris",
      severity: "moderate",
      source: "suggested",
      confirmedAt: createdAt,
    },
  ];

  const devices: DeviceDefinition[] = [
    {
      id: "device_1",
      name: "Hydra Facial",
      costPerUse: 900,
    },
    {
      id: "device_2",
      name: "Blue Light LED",
      costPerUse: 400,
    },
  ];

  const procedures: ProcedureDefinition[] = [
    {
      id: "procedure_1",
      name: "Deep Cleansing",
      cost: 700,
    },
    {
      id: "procedure_2",
      name: "Hydration Boost",
      deviceId: "device_1",
      cost: 850,
    },
    {
      id: "procedure_3",
      name: "Anti-inflammatory LED",
      deviceId: "device_2",
      cost: 550,
    },
  ];

  const treatments: TreatmentDefinition[] = [
    {
      id: "treatment_1",
      name: "Acne Control Protocol",
      relatedConditionIds: ["condition_1"],
      homeCareGuide: "Cleanser + niacinamide + SPF daily",
      procedureIds: ["procedure_1", "procedure_2", "procedure_3"],
    },
  ];

  const packages: TreatmentPackage[] = [
    {
      id: "package_1",
      name: "Acne Recovery 4 Sessions",
      sessionsCount: 4,
      sessionIntervalDays: 28,
      sessionScenarios: [
        { index: 1, procedureIds: ["procedure_1", "procedure_3"] },
        { index: 2, procedureIds: ["procedure_1", "procedure_2"] },
        { index: 3, procedureIds: ["procedure_1", "procedure_3"] },
        { index: 4, procedureIds: ["procedure_1", "procedure_2", "procedure_3"] },
      ],
      includedProcedureIds: ["procedure_1", "procedure_2", "procedure_3"],
    },
  ];

  const plan: ClientTreatmentPlan = {
    id: "plan_1",
    clientId: client.id,
    packageId: "package_1",
    sessionsCount: 4,
    sessionIntervalDays: 28,
    scenarios: packages[0].sessionScenarios,
    discountAmount: 0,
    createdAt,
  };

  const treatmentSessions: TreatmentSession[] = Array.from({ length: 4 }).map((_, idx) => ({
    id: `session_${idx + 1}`,
    planId: plan.id,
    clientId: client.id,
    sessionIndex: idx + 1,
    scheduledFor: addDaysIso(idx * 28),
    status: idx === 0 ? "completed" : "scheduled",
    performedProcedureIds: idx === 0 ? ["procedure_1", "procedure_3"] : [],
    notes: idx === 0 ? "Good response after first session" : undefined,
    beforePhotoUrls: idx === 0 ? ["/mock/before-1.jpg"] : [],
    afterPhotoUrls: idx === 0 ? ["/mock/after-1.jpg"] : [],
    completedAt: idx === 0 ? addDaysIso(-1) : undefined,
  }));

  const homeCareRoutines: HomeCareRoutineItem[] = [
    {
      id: "routine_1",
      clientId: client.id,
      title: "Gentle Cleanser",
      instructions: "Use morning and night with lukewarm water",
      frequency: "daily_twice",
    },
    {
      id: "routine_2",
      clientId: client.id,
      title: "Niacinamide Serum",
      instructions: "Apply after cleanser before moisturizer",
      frequency: "daily_once",
    },
    {
      id: "routine_3",
      clientId: client.id,
      title: "SPF 50",
      instructions: "Reapply every 3-4 hours",
      frequency: "daily_once",
    },
  ];

  const homeCareActions: HomeCareAction[] = [
    {
      id: "home_action_1",
      clientId: client.id,
      routineItemId: "routine_1",
      date: addDaysIso(-1),
      completed: true,
      note: "completed as planned",
    },
    {
      id: "home_action_2",
      clientId: client.id,
      routineItemId: "routine_2",
      date: addDaysIso(-1),
      completed: false,
      note: "missed at night",
    },
  ];

  const media: MediaAsset[] = [
    {
      id: "media_1",
      clientId: client.id,
      source: "session_before",
      url: "/mock/before-1.jpg",
      createdAt,
    },
    {
      id: "media_2",
      clientId: client.id,
      source: "session_after",
      url: "/mock/after-1.jpg",
      createdAt,
    },
  ];

  const events: DomainEvent[] = [
    {
      id: "event_1",
      clientId: client.id,
      type: "client_created",
      payload: { clientId: client.id },
      createdAt,
    },
    {
      id: "event_2",
      clientId: client.id,
      type: "plan_assigned",
      payload: { planId: plan.id, packageId: "package_1" },
      createdAt,
    },
  ];

  return {
    experts: [expert],
    clients: [client],
    sessions: [],
    skinProfiles,
    skinFeatures,
    symptoms,
    conditions,
    confirmedConditions,
    devices,
    procedures,
    treatments,
    packages,
    plans: [plan],
    treatmentSessions,
    homeCareRoutines,
    homeCareActions,
    progressReports: [],
    notifications: [],
    media,
    events,
  };
};

let inMemoryDb: MockDb | null = null;

const readDb = (): MockDb => {
  if (inMemoryDb) {
    return inMemoryDb;
  }

  if (!inBrowser()) {
    inMemoryDb = createSeedDb();
    return inMemoryDb;
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    inMemoryDb = createSeedDb();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(inMemoryDb));
    return inMemoryDb;
  }

  try {
    inMemoryDb = JSON.parse(raw) as MockDb;
  } catch {
    inMemoryDb = createSeedDb();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(inMemoryDb));
  }

  return inMemoryDb;
};

const writeDb = (db: MockDb) => {
  inMemoryDb = db;
  if (inBrowser()) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  }
};

const findClientOrThrow = (db: MockDb, clientId: string): ClientProfile => {
  const client = db.clients.find((item) => item.id === clientId);
  if (!client) {
    throw new Error("Client not found");
  }
  return client;
};

const findPlanOrThrow = (db: MockDb, planId: string): ClientTreatmentPlan => {
  const plan = db.plans.find((item) => item.id === planId);
  if (!plan) {
    throw new Error("Plan not found");
  }
  return plan;
};

const findPackageOrThrow = (db: MockDb, packageId: string): TreatmentPackage => {
  const pkg = db.packages.find((item) => item.id === packageId);
  if (!pkg) {
    throw new Error("Package not found");
  }
  return pkg;
};

const findSessionOrThrow = (db: MockDb, sessionId: string): TreatmentSession => {
  const session = db.treatmentSessions.find((item) => item.id === sessionId);
  if (!session) {
    throw new Error("Session not found");
  }
  return session;
};

const recordEvent = (
  db: MockDb,
  clientId: string,
  type: string,
  payload: Record<string, unknown>
) => {
  db.events.push({
    id: makeId("event"),
    clientId,
    type,
    payload,
    createdAt: nowIso(),
  });
};

const getScenarioForSession = (scenarios: SessionScenario[], sessionIndex: number): SessionScenario => {
  return (
    scenarios.find((item) => item.index === sessionIndex) ||
    scenarios[scenarios.length - 1] ||
    { index: sessionIndex, procedureIds: [] }
  );
};

const calculateProcedureCost = (db: MockDb, procedureId: string): number => {
  const procedure = db.procedures.find((item) => item.id === procedureId);
  if (!procedure) {
    return 0;
  }
  const deviceCost = procedure.deviceId
    ? db.devices.find((device) => device.id === procedure.deviceId)?.costPerUse || 0
    : 0;
  return procedure.cost + deviceCost;
};

const calculatePricing = (db: MockDb, plan: ClientTreatmentPlan): PricingBreakdown => {
  const sessionCosts = Array.from({ length: plan.sessionsCount }).map((_, idx) => {
    const sessionIndex = idx + 1;
    const scenario = getScenarioForSession(plan.scenarios, sessionIndex);
    const amount = scenario.procedureIds.reduce(
      (sum, procedureId) => sum + calculateProcedureCost(db, procedureId),
      0
    );
    return { sessionIndex, amount };
  });

  const subtotal = sessionCosts.reduce((sum, item) => sum + item.amount, 0);
  const discountAmount = Math.max(0, Math.min(plan.discountAmount, subtotal));

  return {
    sessionCosts,
    subtotal,
    discountAmount,
    total: subtotal - discountAmount,
  };
};

const normalizeText = (value: string) => value.trim().toLowerCase();

class MockClinicGatewayImpl implements ClinicGateway {
  async loginExpert(identifier: string, password: string): Promise<ExpertSession> {
    const db = readDb();
    const expert = db.experts.find(
      (item) => item.phone === identifier || item.email === identifier
    );

    if (!expert || password.length < 4) {
      throw new Error("Invalid credentials");
    }

    const createdAt = nowIso();
    const session: ExpertSession = {
      token: makeId("token"),
      expertId: expert.id,
      createdAt,
      expiresAt: addDaysIso(7),
    };

    db.sessions.push(session);
    writeDb(db);

    return wait(session);
  }

  async loginClient(phone: string, otp: string): Promise<{ clientId: string }> {
    const db = readDb();
    const client = db.clients.find((item) => item.phone === phone);
    if (!client || otp.length < 4) {
      throw new Error("Invalid OTP or phone");
    }
    return wait({ clientId: client.id });
  }

  async getDashboard(): Promise<ClinicDashboardSnapshot> {
    const db = readDb();
    const expert = db.experts[0];

    return wait({
      expert,
      clientsCount: db.clients.length,
      activePlansCount: db.plans.length,
      sessionsScheduledCount: db.treatmentSessions.filter((item) => item.status === "scheduled").length,
      sessionsCompletedCount: db.treatmentSessions.filter((item) => item.status === "completed").length,
    });
  }

  async listClients(): Promise<ClientProfile[]> {
    const db = readDb();
    return wait(
      [...db.clients].sort((a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      )
    );
  }

  async createClient(
    input: Omit<ClientProfile, "id" | "createdAt" | "updatedAt">
  ): Promise<ClientProfile> {
    const db = readDb();
    const createdAt = nowIso();

    const client: ClientProfile = {
      id: makeId("client"),
      createdAt,
      updatedAt: createdAt,
      ...input,
    };

    db.clients.push(client);
    db.skinProfiles.push({ clientId: client.id, skinType: "normal", updatedAt: createdAt });
    recordEvent(db, client.id, "client_created", { clientId: client.id, fullName: client.fullName });
    writeDb(db);

    return wait(client);
  }

  async updateClient(
    clientId: string,
    patch: Partial<Omit<ClientProfile, "id" | "createdAt">>
  ): Promise<ClientProfile> {
    const db = readDb();
    const client = findClientOrThrow(db, clientId);

    Object.assign(client, patch, { updatedAt: nowIso() });
    recordEvent(db, clientId, "client_updated", { patch });
    writeDb(db);

    return wait(client);
  }

  async getClientTimeline(clientId: string): Promise<ClientTimeline> {
    const db = readDb();
    const client = findClientOrThrow(db, clientId);

    return wait({
      client,
      skinProfile: db.skinProfiles.find((item) => item.clientId === clientId),
      symptoms: db.symptoms.filter((item) => item.clientId === clientId),
      confirmedConditions: db.confirmedConditions.filter((item) => item.clientId === clientId),
      sessions: db.treatmentSessions.filter((item) => item.clientId === clientId),
      homeCareActions: db.homeCareActions.filter((item) => item.clientId === clientId),
      media: db.media.filter((item) => item.clientId === clientId),
      events: db.events.filter((item) => item.clientId === clientId),
    });
  }

  async setSkinType(clientId: string, skinType: SkinType): Promise<void> {
    const db = readDb();
    findClientOrThrow(db, clientId);

    const existing = db.skinProfiles.find((item) => item.clientId === clientId);
    if (existing) {
      existing.skinType = skinType;
      existing.updatedAt = nowIso();
    } else {
      db.skinProfiles.push({ clientId, skinType, updatedAt: nowIso() });
    }

    recordEvent(db, clientId, "skin_type_set", { skinType });
    writeDb(db);
    await wait(null);
  }

  async upsertSkinFeature(
    clientId: string,
    input: Omit<SkinFeatureRecord, "id" | "clientId" | "recordedAt">
  ): Promise<SkinFeatureRecord> {
    const db = readDb();
    findClientOrThrow(db, clientId);

    const existing = db.skinFeatures.find(
      (item) => item.clientId === clientId && item.key === input.key
    );

    if (existing) {
      existing.hasFeature = input.hasFeature;
      existing.intensity = input.intensity;
      existing.recordedAt = nowIso();
      recordEvent(db, clientId, "skin_feature_updated", { key: input.key, value: input });
      writeDb(db);
      return wait(existing);
    }

    const record: SkinFeatureRecord = {
      id: makeId("feature"),
      clientId,
      key: input.key,
      hasFeature: input.hasFeature,
      intensity: input.intensity,
      recordedAt: nowIso(),
    };

    db.skinFeatures.push(record);
    recordEvent(db, clientId, "skin_feature_created", { key: input.key, value: input });
    writeDb(db);

    return wait(record);
  }

  async listSkinFeatures(clientId: string): Promise<SkinFeatureRecord[]> {
    const db = readDb();
    return wait(db.skinFeatures.filter((item) => item.clientId === clientId));
  }

  async addSymptom(
    clientId: string,
    input: Omit<SymptomRecord, "id" | "clientId" | "recordedAt" | "active">
  ): Promise<SymptomRecord> {
    const db = readDb();
    findClientOrThrow(db, clientId);

    const symptom: SymptomRecord = {
      id: makeId("symptom"),
      clientId,
      symptom: input.symptom,
      severity: input.severity,
      active: true,
      recordedAt: nowIso(),
    };

    db.symptoms.push(symptom);
    recordEvent(db, clientId, "symptom_added", { symptom: input.symptom, severity: input.severity });
    writeDb(db);

    return wait(symptom);
  }

  async updateSymptom(clientId: string, symptomId: string, severity: SymptomSeverity): Promise<SymptomRecord> {
    const db = readDb();
    const symptom = db.symptoms.find((item) => item.clientId === clientId && item.id === symptomId);

    if (!symptom) {
      throw new Error("Symptom not found");
    }

    symptom.severity = severity;
    symptom.recordedAt = nowIso();

    recordEvent(db, clientId, "symptom_updated", { symptomId, severity });
    writeDb(db);

    return wait(symptom);
  }

  async removeSymptom(clientId: string, symptomId: string): Promise<void> {
    const db = readDb();
    const symptom = db.symptoms.find((item) => item.clientId === clientId && item.id === symptomId);
    if (!symptom) {
      throw new Error("Symptom not found");
    }

    symptom.active = false;
    symptom.recordedAt = nowIso();

    recordEvent(db, clientId, "symptom_removed", { symptomId });
    writeDb(db);
    await wait(null);
  }

  async listSymptoms(clientId: string): Promise<SymptomRecord[]> {
    const db = readDb();
    return wait(db.symptoms.filter((item) => item.clientId === clientId));
  }

  async calculateConditionMatch(clientId: string): Promise<ConditionSuggestion[]> {
    const db = readDb();
    const client = findClientOrThrow(db, clientId);

    const activeSymptoms = db.symptoms
      .filter((item) => item.clientId === clientId && item.active)
      .map((item) => ({ name: normalizeText(item.symptom), severity: item.severity }));

    const activeFeatures = db.skinFeatures
      .filter((item) => item.clientId === clientId && item.hasFeature)
      .map((item) => normalizeText(item.key));

    const suggestions = db.conditions
      .map((condition) => {
        const symptomRefs = condition.relatedSymptoms.map(normalizeText);
        const featureRefs = condition.relatedSkinFeatures.map(normalizeText);

        const symptomHits = activeSymptoms.filter((symptom) => symptomRefs.includes(symptom.name));
        const symptomMax = Math.max(1, symptomRefs.length);
        const symptomScore =
          (symptomHits.reduce((sum, item) => sum + item.severity, 0) / (symptomMax * 5)) * 65;

        const featureHits = activeFeatures.filter((feature) => featureRefs.includes(feature));
        const featureMax = Math.max(1, featureRefs.length);
        const featureScore = (featureHits.length / featureMax) * 25;

        const ageScore = client.age >= 16 && client.age <= 50 ? 10 : 6;

        const matchPercent = Math.round(Math.min(100, symptomScore + featureScore + ageScore));

        return {
          conditionId: condition.id,
          conditionName: condition.name,
          matchPercent,
        } satisfies ConditionSuggestion;
      })
      .sort((a, b) => b.matchPercent - a.matchPercent)
      .slice(0, 5);

    recordEvent(db, clientId, "condition_match_calculated", {
      top: suggestions.map((item) => ({ id: item.conditionId, percent: item.matchPercent })),
    });
    writeDb(db);

    return wait(suggestions);
  }

  async confirmCondition(
    clientId: string,
    conditionId: string,
    severity: SeverityLevel
  ): Promise<ConfirmedCondition> {
    const db = readDb();
    findClientOrThrow(db, clientId);
    const condition = db.conditions.find((item) => item.id === conditionId);
    if (!condition) {
      throw new Error("Condition not found");
    }

    const existing = db.confirmedConditions.find(
      (item) => item.clientId === clientId && item.conditionId === conditionId
    );

    if (existing) {
      existing.severity = severity;
      existing.confirmedAt = nowIso();
      existing.source = "suggested";
      recordEvent(db, clientId, "condition_confirmed", { conditionId, severity, updated: true });
      writeDb(db);
      return wait(existing);
    }

    const confirmed: ConfirmedCondition = {
      id: makeId("confirmed"),
      clientId,
      conditionId,
      conditionName: condition.name,
      severity,
      source: "suggested",
      confirmedAt: nowIso(),
    };

    db.confirmedConditions.push(confirmed);
    recordEvent(db, clientId, "condition_confirmed", { conditionId, severity, updated: false });
    writeDb(db);

    return wait(confirmed);
  }

  async addManualCondition(
    clientId: string,
    conditionName: string,
    severity: SeverityLevel
  ): Promise<ConfirmedCondition> {
    const db = readDb();
    findClientOrThrow(db, clientId);

    const confirmed: ConfirmedCondition = {
      id: makeId("manual_condition"),
      clientId,
      conditionId: `manual_${normalizeText(conditionName).replace(/\s+/g, "_")}`,
      conditionName,
      severity,
      source: "manual",
      confirmedAt: nowIso(),
    };

    db.confirmedConditions.push(confirmed);
    recordEvent(db, clientId, "condition_manual_added", { conditionName, severity });
    writeDb(db);

    return wait(confirmed);
  }

  async listConfirmedConditions(clientId: string): Promise<ConfirmedCondition[]> {
    const db = readDb();
    return wait(db.confirmedConditions.filter((item) => item.clientId === clientId));
  }

  async listConditions(): Promise<ConditionDefinition[]> {
    const db = readDb();
    return wait(db.conditions);
  }

  async createCondition(input: Omit<ConditionDefinition, "id">): Promise<ConditionDefinition> {
    const db = readDb();
    const condition: ConditionDefinition = {
      id: makeId("condition"),
      ...input,
    };
    db.conditions.push(condition);
    writeDb(db);
    return wait(condition);
  }

  async updateCondition(
    conditionId: string,
    patch: Partial<Omit<ConditionDefinition, "id">>
  ): Promise<ConditionDefinition> {
    const db = readDb();
    const condition = db.conditions.find((item) => item.id === conditionId);
    if (!condition) {
      throw new Error("Condition not found");
    }

    Object.assign(condition, patch);
    writeDb(db);
    return wait(condition);
  }

  async listDevices(): Promise<DeviceDefinition[]> {
    const db = readDb();
    return wait(db.devices);
  }

  async upsertDevice(
    input: Partial<DeviceDefinition> & Pick<DeviceDefinition, "name" | "costPerUse">
  ): Promise<DeviceDefinition> {
    const db = readDb();

    if (input.id) {
      const existing = db.devices.find((item) => item.id === input.id);
      if (existing) {
        existing.name = input.name;
        existing.costPerUse = input.costPerUse;
        writeDb(db);
        return wait(existing);
      }
    }

    const device: DeviceDefinition = {
      id: makeId("device"),
      name: input.name,
      costPerUse: input.costPerUse,
    };

    db.devices.push(device);
    writeDb(db);

    return wait(device);
  }

  async listProcedures(): Promise<ProcedureDefinition[]> {
    const db = readDb();
    return wait(db.procedures);
  }

  async upsertProcedure(
    input: Partial<ProcedureDefinition> & Pick<ProcedureDefinition, "name" | "cost">
  ): Promise<ProcedureDefinition> {
    const db = readDb();

    if (input.id) {
      const existing = db.procedures.find((item) => item.id === input.id);
      if (existing) {
        existing.name = input.name;
        existing.cost = input.cost;
        existing.deviceId = input.deviceId;
        writeDb(db);
        return wait(existing);
      }
    }

    const procedure: ProcedureDefinition = {
      id: makeId("procedure"),
      name: input.name,
      cost: input.cost,
      deviceId: input.deviceId,
    };

    db.procedures.push(procedure);
    writeDb(db);

    return wait(procedure);
  }

  async createTreatment(input: {
    name: string;
    relatedConditionIds: string[];
    homeCareGuide: string;
    procedureIds: string[];
  }): Promise<{ id: string }> {
    const db = readDb();

    const treatment: TreatmentDefinition = {
      id: makeId("treatment"),
      name: input.name,
      relatedConditionIds: input.relatedConditionIds,
      homeCareGuide: input.homeCareGuide,
      procedureIds: input.procedureIds,
    };

    db.treatments.push(treatment);
    writeDb(db);

    return wait({ id: treatment.id });
  }

  async createTreatmentPackage(input: Omit<TreatmentPackage, "id">): Promise<TreatmentPackage> {
    const db = readDb();

    const pkg: TreatmentPackage = {
      id: makeId("package"),
      ...input,
    };

    db.packages.push(pkg);
    writeDb(db);

    return wait(pkg);
  }

  async assignPackageToClient(clientId: string, packageId: string): Promise<ClientTreatmentPlan> {
    const db = readDb();
    findClientOrThrow(db, clientId);
    const pkg = findPackageOrThrow(db, packageId);

    const plan: ClientTreatmentPlan = {
      id: makeId("plan"),
      clientId,
      packageId,
      sessionsCount: pkg.sessionsCount,
      sessionIntervalDays: pkg.sessionIntervalDays,
      scenarios: pkg.sessionScenarios,
      discountAmount: 0,
      createdAt: nowIso(),
    };

    db.plans.push(plan);

    Array.from({ length: plan.sessionsCount }).forEach((_, idx) => {
      db.treatmentSessions.push({
        id: makeId("session"),
        planId: plan.id,
        clientId,
        sessionIndex: idx + 1,
        scheduledFor: addDaysIso(idx * plan.sessionIntervalDays),
        status: "scheduled",
        performedProcedureIds: [],
        beforePhotoUrls: [],
        afterPhotoUrls: [],
      });
    });

    recordEvent(db, clientId, "package_assigned", { packageId, planId: plan.id });
    writeDb(db);

    return wait(plan);
  }

  async generateTreatmentPlan(clientId: string): Promise<ClientTreatmentPlan> {
    const db = readDb();
    findClientOrThrow(db, clientId);

    const latestPlan = [...db.plans]
      .filter((item) => item.clientId === clientId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0];

    if (latestPlan) {
      return wait(latestPlan);
    }

    const fallbackPackage = db.packages[0];
    if (!fallbackPackage) {
      throw new Error("No package available to generate plan");
    }

    return this.assignPackageToClient(clientId, fallbackPackage.id);
  }

  async getClientPlan(clientId: string): Promise<ClientTreatmentPlan | null> {
    const db = readDb();

    const latest = [...db.plans]
      .filter((item) => item.clientId === clientId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0];

    return wait(latest || null);
  }

  async calculateSessionCost(planId: string, sessionIndex: number): Promise<number> {
    const db = readDb();
    const plan = findPlanOrThrow(db, planId);
    const scenario = getScenarioForSession(plan.scenarios, sessionIndex);

    const amount = scenario.procedureIds.reduce(
      (sum, procedureId) => sum + calculateProcedureCost(db, procedureId),
      0
    );

    return wait(amount);
  }

  async applyDiscount(planId: string, discountAmount: number): Promise<PricingBreakdown> {
    const db = readDb();
    const plan = findPlanOrThrow(db, planId);

    const pricingBefore = calculatePricing(db, plan);
    plan.discountAmount = Math.max(0, Math.min(discountAmount, pricingBefore.subtotal));

    recordEvent(db, plan.clientId, "discount_applied", { planId, discountAmount: plan.discountAmount });
    writeDb(db);

    return wait(calculatePricing(db, plan));
  }

  async getPlanPricing(planId: string): Promise<PricingBreakdown> {
    const db = readDb();
    const plan = findPlanOrThrow(db, planId);
    return wait(calculatePricing(db, plan));
  }

  async scheduleSession(planId: string, sessionIndex: number, scheduledFor: string): Promise<TreatmentSession> {
    const db = readDb();
    const plan = findPlanOrThrow(db, planId);

    let session = db.treatmentSessions.find(
      (item) => item.planId === planId && item.sessionIndex === sessionIndex
    );

    if (session) {
      if (session.status === "completed") {
        throw new Error("Completed session cannot be rescheduled");
      }
      session.scheduledFor = scheduledFor;
    } else {
      session = {
        id: makeId("session"),
        planId,
        clientId: plan.clientId,
        sessionIndex,
        scheduledFor,
        status: "scheduled",
        performedProcedureIds: [],
        beforePhotoUrls: [],
        afterPhotoUrls: [],
      };
      db.treatmentSessions.push(session);
    }

    recordEvent(db, plan.clientId, "session_scheduled", { planId, sessionIndex, scheduledFor });
    writeDb(db);

    return wait(session);
  }

  async executeSession(sessionId: string, execution: SessionExecution): Promise<TreatmentSession> {
    const db = readDb();
    const session = findSessionOrThrow(db, sessionId);

    if (session.status === "completed") {
      throw new Error("Completed session cannot be modified");
    }

    session.status = "in_progress";
    session.performedProcedureIds = execution.performedProcedureIds;
    session.notes = execution.notes;

    recordEvent(db, session.clientId, "session_executed", {
      sessionId,
      performedProcedureIds: execution.performedProcedureIds,
    });

    writeDb(db);
    return wait(session);
  }

  async uploadSessionPhotos(
    sessionId: string,
    payload: { beforePhotoUrls?: string[]; afterPhotoUrls?: string[] }
  ): Promise<TreatmentSession> {
    const db = readDb();
    const session = findSessionOrThrow(db, sessionId);

    if (session.status === "completed") {
      throw new Error("Completed session cannot be modified");
    }

    if (payload.beforePhotoUrls?.length) {
      session.beforePhotoUrls = [...session.beforePhotoUrls, ...payload.beforePhotoUrls];
      payload.beforePhotoUrls.forEach((url) => {
        db.media.push({
          id: makeId("media"),
          clientId: session.clientId,
          source: "session_before",
          url,
          createdAt: nowIso(),
        });
      });
    }

    if (payload.afterPhotoUrls?.length) {
      session.afterPhotoUrls = [...session.afterPhotoUrls, ...payload.afterPhotoUrls];
      payload.afterPhotoUrls.forEach((url) => {
        db.media.push({
          id: makeId("media"),
          clientId: session.clientId,
          source: "session_after",
          url,
          createdAt: nowIso(),
        });
      });
    }

    recordEvent(db, session.clientId, "session_photos_uploaded", {
      sessionId,
      before: payload.beforePhotoUrls?.length || 0,
      after: payload.afterPhotoUrls?.length || 0,
    });

    writeDb(db);
    return wait(session);
  }

  async completeSession(sessionId: string): Promise<TreatmentSession> {
    const db = readDb();
    const session = findSessionOrThrow(db, sessionId);

    if (session.status === "completed") {
      return wait(session);
    }

    session.status = "completed";
    session.completedAt = nowIso();

    recordEvent(db, session.clientId, "session_completed", { sessionId });
    writeDb(db);

    return wait(session);
  }

  async listSessions(clientId: string): Promise<TreatmentSession[]> {
    const db = readDb();
    return wait(
      db.treatmentSessions
        .filter((item) => item.clientId === clientId)
        .sort((a, b) => a.sessionIndex - b.sessionIndex)
    );
  }

  async defineHomeCareRoutine(
    clientId: string,
    routines: Omit<HomeCareRoutineItem, "id" | "clientId">[]
  ): Promise<HomeCareRoutineItem[]> {
    const db = readDb();
    findClientOrThrow(db, clientId);

    db.homeCareRoutines = db.homeCareRoutines.filter((item) => item.clientId !== clientId);
    const created = routines.map((item) => ({
      id: makeId("routine"),
      clientId,
      title: item.title,
      instructions: item.instructions,
      frequency: item.frequency,
    }));

    db.homeCareRoutines.push(...created);
    recordEvent(db, clientId, "homecare_defined", { routinesCount: created.length });
    writeDb(db);

    return wait(created);
  }

  async viewHomeCarePlan(clientId: string): Promise<HomeCareRoutineItem[]> {
    const db = readDb();
    return wait(db.homeCareRoutines.filter((item) => item.clientId === clientId));
  }

  async registerHomeCareAction(
    clientId: string,
    input: Omit<HomeCareAction, "id" | "clientId">
  ): Promise<HomeCareAction> {
    const db = readDb();
    findClientOrThrow(db, clientId);

    const action: HomeCareAction = {
      id: makeId("home_action"),
      clientId,
      routineItemId: input.routineItemId,
      date: input.date,
      completed: input.completed,
      note: input.note,
      photoUrl: input.photoUrl,
    };

    db.homeCareActions.push(action);

    if (input.photoUrl) {
      db.media.push({
        id: makeId("media"),
        clientId,
        source: "homecare",
        url: input.photoUrl,
        createdAt: nowIso(),
      });
    }

    recordEvent(db, clientId, "homecare_action_registered", {
      routineItemId: input.routineItemId,
      completed: input.completed,
    });
    writeDb(db);

    return wait(action);
  }

  async uploadHomeCarePhoto(actionId: string, photoUrl: string): Promise<HomeCareAction> {
    const db = readDb();
    const action = db.homeCareActions.find((item) => item.id === actionId);

    if (!action) {
      throw new Error("Home care action not found");
    }

    action.photoUrl = photoUrl;
    db.media.push({
      id: makeId("media"),
      clientId: action.clientId,
      source: "homecare",
      url: photoUrl,
      createdAt: nowIso(),
    });

    recordEvent(db, action.clientId, "homecare_photo_uploaded", { actionId });
    writeDb(db);

    return wait(action);
  }

  async trackProgress(clientId: string): Promise<ProgressReport> {
    const db = readDb();
    findClientOrThrow(db, clientId);

    const symptoms = db.symptoms.filter((item) => item.clientId === clientId && item.active);
    const severityAverage =
      symptoms.length === 0
        ? 0
        : symptoms.reduce((sum, item) => sum + item.severity, 0) / symptoms.length;

    const symptomTrendScore = Math.max(0, Math.round(100 - (severityAverage / 5) * 100));

    const actions = db.homeCareActions.filter((item) => item.clientId === clientId);
    const adherenceScore =
      actions.length === 0
        ? 0
        : Math.round(
            (actions.filter((item) => item.completed).length / actions.length) * 100
          );

    const clientSessions = db.treatmentSessions.filter((item) => item.clientId === clientId);
    const completedRatio =
      clientSessions.length === 0
        ? 0
        : clientSessions.filter((item) => item.status === "completed").length /
          clientSessions.length;

    const overallProgressScore = Math.round(
      symptomTrendScore * 0.5 + adherenceScore * 0.3 + completedRatio * 100 * 0.2
    );

    const report: ProgressReport = {
      clientId,
      periodStart: addDaysIso(-28),
      periodEnd: nowIso(),
      symptomTrendScore,
      adherenceScore,
      overallProgressScore,
      summary:
        overallProgressScore >= 75
          ? "Strong improvement trend"
          : overallProgressScore >= 50
          ? "Moderate progress, continue protocol"
          : "Needs plan adjustment",
    };

    db.progressReports.push(report);
    recordEvent(db, clientId, "progress_tracked", {
      symptomTrendScore,
      adherenceScore,
      overallProgressScore,
    });
    writeDb(db);

    return wait(report);
  }

  async viewProgressTimeline(clientId: string): Promise<ProgressReport[]> {
    const db = readDb();
    const reports = db.progressReports.filter((item) => item.clientId === clientId);

    if (reports.length > 0) {
      return wait(reports);
    }

    const firstReport = await this.trackProgress(clientId);
    return wait([firstReport]);
  }

  async sendSessionReminder(sessionId: string): Promise<void> {
    const db = readDb();
    const session = findSessionOrThrow(db, sessionId);

    db.notifications.push({
      id: makeId("notification"),
      clientId: session.clientId,
      type: "session_reminder",
      payload: `Session #${session.sessionIndex} reminder`,
      sentAt: nowIso(),
    });

    recordEvent(db, session.clientId, "session_reminder_sent", { sessionId });
    writeDb(db);

    await wait(null);
  }

  async sendHomeCareReminder(clientId: string): Promise<void> {
    const db = readDb();
    findClientOrThrow(db, clientId);

    db.notifications.push({
      id: makeId("notification"),
      clientId,
      type: "homecare_reminder",
      payload: "Daily home care reminder",
      sentAt: nowIso(),
    });

    recordEvent(db, clientId, "homecare_reminder_sent", {});
    writeDb(db);

    await wait(null);
  }

  async storeClientImage(
    clientId: string,
    source: MediaAsset["source"],
    url: string
  ): Promise<MediaAsset> {
    const db = readDb();
    findClientOrThrow(db, clientId);

    const asset: MediaAsset = {
      id: makeId("media"),
      clientId,
      source,
      url,
      createdAt: nowIso(),
    };

    db.media.push(asset);
    recordEvent(db, clientId, "image_stored", { source, url });
    writeDb(db);

    return wait(asset);
  }

  async viewImageHistory(clientId: string): Promise<MediaAsset[]> {
    const db = readDb();
    return wait(db.media.filter((item) => item.clientId === clientId));
  }

  async getEvents(clientId: string): Promise<DomainEvent[]> {
    const db = readDb();
    return wait(db.events.filter((item) => item.clientId === clientId));
  }

  async rebuildClientState(clientId: string): Promise<RebuiltClientState> {
    const db = readDb();
    findClientOrThrow(db, clientId);

    const events = db.events.filter((item) => item.clientId === clientId);
    const latestSkinType = db.skinProfiles.find((item) => item.clientId === clientId)?.skinType;
    const activeSymptoms = db.symptoms
      .filter((item) => item.clientId === clientId && item.active)
      .map((item) => item.symptom);
    const confirmedConditionNames = db.confirmedConditions
      .filter((item) => item.clientId === clientId)
      .map((item) => item.conditionName);
    const completedSessions = db.treatmentSessions.filter(
      (item) => item.clientId === clientId && item.status === "completed"
    ).length;

    return wait({
      clientId,
      totalEvents: events.length,
      latestSkinType,
      activeSymptoms,
      confirmedConditionNames,
      completedSessions,
    });
  }

  async resetMockData(): Promise<void> {
    const seed = createSeedDb();
    writeDb(seed);
    await wait(null);
  }
}

export const mockClinicGateway: ClinicGateway = new MockClinicGatewayImpl();
