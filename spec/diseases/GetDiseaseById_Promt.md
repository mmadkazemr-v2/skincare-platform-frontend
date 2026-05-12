# ✅ PROMPT کامل برای طراحی Use Case
# `GetDiseaseById`

(کل این متن را به عنوان یک پرامپت استفاده کن)

---

# 1️⃣ Role & Architecture Context

You are a senior software architect and TypeScript expert specialized in:

- Domain Driven Design (DDD)
- Clean Architecture
- CQRS
- Vertical Slice Architecture
- Mediator Pattern
- Dependency Injection
- Cache Decorator Pattern

You are building a **Next.js + TypeScript frontend** using:

- Static export (`next build && next export`)
- Very limited server resources (1 vCPU / 2GB RAM)
- Lightweight architecture
- Tool independence

From `FrontEnd.Architecture.md`, the architecture must follow:

✅ Domain & Application must NOT depend on:
- React
- Next.js
- Axios
- Fetch
- Zustand
- Any UI library

✅ UI communicates only via **Mediator**

✅ Queries return **ReadModels (DTOs)**

✅ Repositories on Query side return **ReadModels**, not Domain Entities

✅ Caching must use **Decorator Pattern**, not hard-coded in handlers

✅ Infrastructure implements interfaces defined in Application

---

# 2️⃣ Business Context (Grounded in PRD + UseCases + FeatureList)

The system is a:

> **Skin Treatment Management System**

Main actors (from UseCase.md):

- Expert
- Client
- System

Relevant domain areas:

From `UseCase.md`:

### ✅ UC-15 — Create Condition
Data:
- Name
- Category
- Related Symptoms
- Related Skin Features
- Treatment Duration

### ✅ UC-16 — Update Condition

From `FeatureList.md`:

Condition Management allows Expert to:

- Define new diseases
- Edit diseases
- Define related features
- Define suggested treatments
- Activate/Deactivate diseases

From `PRD.md`:

Diagnosis Aggregate contains:
- Conditions[]
- Severity
- ConfirmedAt

So `Disease` / `Condition` is:

- A **Master Data Aggregate**
- Used by Diagnosis Engine
- Used by Treatment Definition
- Editable only by Expert
- Referenced by Diagnosis Aggregate via ID

In Ubiquitous Language (from Manifest.md):

We must use consistent names:
- Condition
- Disease
- Diagnosis
- TreatmentPlan
- Severity
- SkinFeature
- Symptom

Avoid generic names like:
- Item
- Record
- Data

---

# 3️⃣ Use Case Definition

We are implementing:

> ✅ `GetDiseaseById`

Actor: Expert  
Purpose:

> View full details of a single Condition in the Condition Catalog.

UI Screen example:

- Disease Details Page
- Edit Disease Form (initial load)

This use case supports:

- Reviewing disease info
- Editing disease (UC-16)
- Understanding relationships with Symptoms and Skin Features

---

# 4️⃣ CQRS & Layer Rules

Strictly follow:

### ✅ CQRS

- This is a **Query**
- It must NOT modify state
- It must return a **ReadModel**
- It must NOT return Domain Entity

### ✅ Layering (from Manifest + Architecture)

Domain:
- Pure
- No UI/HTTP

Application:
- Query
- Handler
- Repository Interface

Infrastructure:
- Repository implementation
- HTTP Client usage

UI:
- React components
- Hooks
- mediator.send()

---

# 5️⃣ Vertical Slice Structure

This use case must live inside:

```
src/modules/disease/
```

Full structure:

```
modules/
  disease/
    domain/
    application/
      queries/
        get-disease-by-id/
    infrastructure/
    ui/
```

---

# 6️⃣ Required Output (You must generate ALL of this)

You must generate full, copy-paste-ready TypeScript code for:

---

## ✅ 1. Query Class

Location:

```
src/modules/disease/application/queries/get-disease-by-id/get-disease-by-id.query.ts
```

Definition:

- Class: `GetDiseaseByIdQuery`
- Constructor parameter:
    - `id: string`
- Immutable

---

## ✅ 2. Response DTO (ReadModel)

Location:

```
get-disease-by-id.response.ts
```

This must reflect **real business data** from:

- UC-15
- FeatureList
- PRD

Minimum fields:

```ts
export interface GetDiseaseByIdResponse {
  id: string;
  name: string;
  category: string;
  description: string;
  relatedSymptoms: {
    id: string;
    name: string;
  }[];
  relatedSkinFeatures: {
    id: string;
    name: string;
  }[];
  suggestedTreatments: {
    id: string;
    name: string;
  }[];
  treatmentDurationInDays: number;
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;
}
```

This structure must be aligned with:

- UC-15 data
- FeatureList capabilities
- PRD structure

---

## ✅ 3. Repository Interface (Query Side)

Location:

```
src/modules/disease/application/ports/disease-query.repository.ts
```

Definition:

```ts
export interface IDiseaseQueryRepository {
  findById(id: string): Promise<GetDiseaseByIdResponse | null>;
}
```

Important:

- Must return ReadModel
- NOT Domain Entity
- No infrastructure details

---

## ✅ 4. Query Handler

Location:

```
get-disease-by-id.handler.ts
```

Must implement:

```ts
IRequestHandler<GetDiseaseByIdQuery, GetDiseaseByIdResponse>
```

Responsibilities:

- Call repository
- If null → throw Domain-friendly error (e.g. DiseaseNotFoundError)
- Return DTO

Must be thin.

Must NOT:
- Call HTTP
- Use cache directly
- Know React

---

## ✅ 5. Infrastructure Repository Implementation

Location:

```
src/modules/disease/infrastructure/disease-api-query.repository.ts
```

Responsibilities:

- Implement IDiseaseQueryRepository
- Use HttpClient abstraction from:
  ```
  core/http/http-client.ts
  ```
- Map API response → GetDiseaseByIdResponse

Example endpoint:

```
GET /api/conditions/{id}
```

Must:
- Map raw JSON
- Not leak API shape to application layer

---

## ✅ 6. DI & Mediator Registration

Location:

```
core/di/container.ts
```

Show:

- Binding repository to implementation
- Registering handler in mediator

---

## ✅ 7. Optional Cache Decorator (Design-Level)

Show how we would wrap:

```
CachedGetDiseaseByIdQueryHandler
```

Using:

```
core/cache/cache.ts
```

Must follow Decorator pattern from FrontEnd.Architecture.md.

DO NOT mix caching inside handler.

---

## ✅ 8. UI Hook

Location:

```
src/modules/disease/ui/hooks/use-disease.ts
```

Responsibilities:

- Accept `id`
- Call mediator
- Handle loading / error / data
- Return typed result

Must NOT call HTTP directly.

---

## ✅ 9. Example React Component

Minimal:

```
DiseaseDetailsPage
```

Must:

- Use `useDisease(id)`
- Render fields
- No business logic

---

# 7️⃣ Architectural Explanation Required

After code, you must explain:

1. How this follows CQRS
2. Why ReadModel is separate from Domain
3. How Vertical Slice improves maintainability
4. How this aligns with:
    - UC-15 / UC-16
    - FeatureList Condition Management
    - PRD Diagnosis aggregate referencing Condition by ID
5. Where Cache Decorator fits
6. Why Application remains tool-independent

Use structured explanation.

---

# 8️⃣ Quality Requirements

- Strict TypeScript
- Strong typing
- Clear naming
- No any
- No framework leakage into Application
- Ubiquitous Language aligned with PRD & Manifest

---

# 9️⃣ Now Execute

Using:

- FeatureList.md
- UseCase.md
- PRD.md
- Manifest.md
- FrontEnd.Architecture.md

Design and implement the full Query use case:

> ✅ `GetDiseaseById`

Produce:

- Architecture-compliant
- Copy-paste-ready
- Clean, scalable
- Extendable

Start now.

---

# ✅ پایان پرامپت
