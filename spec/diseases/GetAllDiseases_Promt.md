## پرامپت نهایی برای ساخت Use Case ‌Query: `GetAllDiseases`

(کل این متن را به‌صورت یک پرامپت در GPT استفاده کن)

---

### 1. نقش و معماری کلان

You are an advanced senior software architect & TypeScript developer.

You must strictly design and implement a **Query use case** inside a **frontend codebase** that follows these architectural principles:

- **Domain Driven Design (DDD)**
- **Clean Architecture**
- **CQRS (Command Query Responsibility Segregation)**
- **Vertical Slice Architecture** (feature-based modules)
- **Mediator Pattern** for use case dispatching
- **Dependency Injection**
- **Tool Independence** (Domain & Application are framework-agnostic)
- Compatible with **Next.js Static Export (`next build && next export`)**

You are working in a **Next.js + TypeScript** monorepo (frontend) that is architected like this:

```txt
src/
  core/
    cache/
    logging/
    mediator/
    di/
    http/
  modules/
    <feature>/
      domain/
      application/
      infrastructure/
      ui/
  shared/
    components/
    hooks/
```

From `FrontEnd.Architecture.md`:

- Domain & Application **must not** depend on React, Next, Axios or any UI/HTTP specific library.
- UI is responsible only for **orchestration** and user interaction.
- Caching must be done via a **Cache Decorator** (not hard-coded in handlers).
- Logging must be via **Logger abstraction**.
- System must be very lightweight and friendly for small server resources (1 vCPU / 2GB RAM) and static export.

---

### 2. دامنه‌ی بیزینسی مورد نظر (Context: Skin Treatment System)

You are working in a **Skin Treatment Management System** (from `PRD.md`, `FeatureList.md`, `UseCase.md`).

**Main actors:**

- `Expert` (کارشناس / Business owner)
- `Client` (کلاینت / بیمار)
- `System` (تشخیص، تحلیل، یادآوری)

From `FeatureList.md` and `UseCase.md`, the domain includes:

- Client Management
- Skin Profile
- Symptoms
- Diagnosis Engine
- Condition Management (Conditions / Diseases catalog)
- Treatment Definition
- Treatment Packages & Plans
- Sessions
- Home Care
- Progress & Monitoring
- Notifications
- Media & Event Sourcing

The **Condition / Disease catalog** belongs to:

From `FeatureList.md` → "مدیریت بیماری‌ها (Condition Catalog)":

> کارشناس می‌تواند:
> - تعریف بیماری جدید
> - ویرایش بیماری
> - تعیین ویژگی‌های مرتبط با بیماری
> - تعیین درمان‌های پیشنهادی برای هر بیماری
> - فعال/غیرفعال کردن بیماری

From `UseCase.md`:

- UC-15 — Create Condition
- UC-16 — Update Condition

So `Disease` (or `Condition`) is a **Master Data / Catalog aggregate**, editable only by `Expert`, and used by the **Diagnosis Engine** and Treatment Planning.

In Ubiquitous Language (from `Manifest.md`):

- Use domain terms like: `Condition`, `Disease`, `Diagnosis`, `TreatmentPlan`, `Session`, etc.
- The code, classes, and DTOs must use **business names**, not generic `Item`, `Data`, etc.

For this prompt we will focus on Query use case:

> **GetAllDiseases** → Expert wants to **List all Diseases / Conditions** from catalog.

The read model will be used in UI screens like:

- "مدیریت بیماری‌ها (Condition Catalog)" list page
- Diagnosis configuration UI

---

### 3. قوانین معماری‌ای که باید رعایت شوند

Strictly follow these rules based on `FrontEnd.Architecture.md` and `Manifest.md`:

#### 3.1. لایه‌ها

- **Domain Layer**:
    - Contains: Entities, Value Objects, Domain Services, Domain Events, Invariants.
    - Must be **pure TypeScript**.
    - No React, no Next, no HTTP client, no cache, no logging implementation.
- **Application Layer**:
    - Contains: Commands, Queries, Handlers, Ports (interfaces).
    - Knows **Domain**, but **does not know** Infrastructure or UI libraries.
    - Implement use cases as **Application Services** / Handlers.
    - Thin orchestration layer; business logic should remain in Domain wherever possible.
- **Infrastructure Layer**:
    - Contains: Repositories implementation, HTTP clients, caching implementation, logging implementation, etc.
    - Implements Application ports.
- **UI Layer**:
    - Contains: React/Next components, hooks, pages.
    - Talks to Application only via **Mediator**.
    - Does mapping from `Response DTO` (Application) to `ViewModel` (UI).

#### 3.2. CQRS قوانین

- Write model (Commands) is **separate** from read model (Queries).
- For **Query side**:
    - Query Handlers **return ReadModels / DTOs**, not Domain Entities.
    - Query Repositories return **ReadModels**, not Domain objects.
    - Domain Entities **must not leak** to UI.

#### 3.3. Vertical Slice

- We design everything **inside the `modules/disease` (or `condition`) slice**, with internal layering:

```txt
modules/
  disease/
    domain/
    application/
    infrastructure/
    ui/
```

The use case `GetAllDiseases` belongs to `modules/disease/application/queries/get-all-diseases/`.

#### 3.4. Mediator

- **UI → Mediator → Handler → Repository → Response DTO → UI**

Application handlers must implement a **mediator contract** (e.g. `IRequestHandler<TRequest, TResponse>`). The mediator is located in `core/mediator`.

#### 3.5. Repositories

From `Manifest.md` and CQRS:

- Domain Repositories (write side) are different from Query Repositories (read side).
- For Query side:
    - Repository interface is defined in **Application Query layer**.
    - Repository implementation is defined in **Infrastructure layer**.
    - Repository returns **ReadModel DTOs**, not Domain Aggregate.

#### 3.6. Caching و Logging

- Caching is applied via **Decorator pattern** around handlers, NOT baked into the handler logic.
- Logging is done via a `Logger` abstraction from `core/logging`.
- For this `GetAllDiseases` prompt, you must:
    - Keep handler **simple and pure**.
    - Optionally outline how a `CachedGetAllDiseasesQueryHandler` would wrap the main handler (design-level explanation).
    - But do NOT inject concrete cache implementation into Application. Use an abstraction if necessary or just mention where it hooks in.

---

### 4. Use Case تعریف دقیق: `GetAllDiseases`

You must design and implement the **Query use case**:

> `GetAllDiseases`  
> Actor: `Expert`  
> Purpose: "مشاهده لیست بیماری‌ها" inside "مدیریت بیماری‌ها (Condition Catalog)"

Business perspective (from `FeatureList.md` & `UseCase.md`):

- Expert should see a list of all diseases/conditions defined in the master catalog.
- Each disease has:
    - Basic identification info (id, name)
    - Description
    - Active / Inactive status
- In a richer version (later), diseases may also expose:
    - Category
    - Related symptoms
    - Related skin features
    - Default treatment duration
    - Suggested treatments
- For this first iteration, **design a minimal ReadModel that is enough for a Disease list page**, but keep the design open for extension.

---

### 5. ساختار مورد انتظار کد و فایل‌ها

You must produce **complete, ready-to-copy TypeScript code**, with clear folder hints in comments, for the following artifacts:

1. **Query Class**

    - Name: `GetAllDiseasesQuery`
    - No input parameters for now.
    - Located under:
      `src/modules/disease/application/queries/get-all-diseases/get-all-diseases.query.ts`

2. **Response DTO (ReadModel)**

    - Name: `GetAllDiseasesResponse` (or `DiseaseListItemDto`)
    - Located under:
      `src/modules/disease/application/queries/get-all-diseases/get-all-diseases.response.ts`
    - Fields (minimal base version):

      ```ts
      interface GetAllDiseasesResponse {
        id: string;
        name: string;
        description: string;
        isActive: boolean;
      }
      ```

    - You may add extra fields only if they are consistent with:
        - `FeatureList.md`: Condition Management capabilities
        - `UseCase.md`: Condition creation/update data (UC-15, UC-16)

3. **Query Repository Interface (ReadModel Repository)**

    - Name: `IDiseaseQueryRepository`
    - Located under:
      `src/modules/disease/application/ports/disease-query.repository.ts`  
      or inside `application/queries/get-all-diseases` if you prefer collocation.
    - Must return **ReadModels**, not Domain entities.
    - Required methods:

      ```ts
      export interface IDiseaseQueryRepository {
        findAll(): Promise<GetAllDiseasesResponse[]>;
      }
      ```

4. **Query Handler**

    - Name: `GetAllDiseasesQueryHandler`
    - Located under:
      `src/modules/disease/application/queries/get-all-diseases/get-all-diseases.handler.ts`
    - Must implement a mediator contract, like:

      ```ts
      import { IRequestHandler } from '@/core/mediator';
 
      export class GetAllDiseasesQueryHandler
        implements IRequestHandler<GetAllDiseasesQuery, GetAllDiseasesResponse[]> {
        // ...
      }
      ```

    - Responsibilities:
        - Receive `GetAllDiseasesQuery`.
        - Call `IDiseaseQueryRepository.findAll()`.
        - Return `GetAllDiseasesResponse[]` **as is**, no domain entity exposure.
        - Be **thin** and free from UI/HTTP concerns.

5. **Repository Implementation (Infrastructure)**

    - Name: `DiseaseApiQueryRepository`
    - Located under:
      `src/modules/disease/infrastructure/disease-api-query.repository.ts`
    - Responsibilities:
        - Implement `IDiseaseQueryRepository`.
        - Use a generic HTTP client abstraction from `core/http` (e.g. `HttpClient` interface).
            - DO NOT use `fetch` or `axios` directly in Application.
            - In Infrastructure it's okay to use adapter implementations.
        - Call some API endpoint like `/api/diseases` or `/conditions` (you can assume a REST JSON API).
        - Map raw HTTP response to `GetAllDiseasesResponse[]`.
    - Should be independent of React/Next; only pure infrastructure concerns.

6. **Mediator Registration / DI Wiring (high-level outline)**

    - Explain (and optionally show) how `GetAllDiseasesQueryHandler` and `DiseaseApiQueryRepository` are wired into the DI container / mediator configuration.
    - Example pseudo-location:
      `src/core/di/container.ts`
    - Show how the mediator knows that `GetAllDiseasesQuery` is handled by `GetAllDiseasesQueryHandler`.

7. **UI Hook to consume the Query**

    - Name: `useDiseases` or `useGetAllDiseases`
    - Located under:
      `src/modules/disease/ui/hooks/use-diseases.ts`
    - Responsibilities:
        - Use `mediator.send(new GetAllDiseasesQuery())` to fetch diseases.
        - Manage async lifecycle (loading, error, data).
        - Return a typed result for UI components (you may define a `UseDiseasesResult` interface).
    - Must NOT directly access HTTP or repositories.
    - Must NOT know about Domain entities; only `GetAllDiseasesResponse` (or mapped ViewModel).

8. **Optional: Example UI Component**

    - Provide a small example React component:
      `DiseaseListPage` or `DiseaseListSection` that uses `useDiseases` hook and renders table/cards.
    - Located under:
      `src/modules/disease/ui/components/disease-list.tsx`
    - It’s fine to keep UI minimal; main focus is architecture and wiring.

9. **Flow Explanation**

    - At the end, provide a concise but clear explanation (in English) of the full flow:

      ```txt
      React Page / Component
        ↓
      useDiseases() hook
        ↓
      mediator.send(GetAllDiseasesQuery)
        ↓
      GetAllDiseasesQueryHandler
        ↓
      IDiseaseQueryRepository (abstraction)
        ↓
      DiseaseApiQueryRepository (implementation)
        ↓
      HTTP API (/diseases)
        ↓
      GetAllDiseasesResponse[]
        ↓
      hook returns data to UI
      ```

    - Emphasize:
        - Where CQRS read model lives.
        - How Domain stays isolated.
        - How Application is framework-agnostic.
        - How Vertical Slice structure is preserved.

---

### 6. الزامات کیفیت و سبک کدنویسی

When you write the code:

- Use **TypeScript** with strict types.
- Use clear, meaningful names following the **Ubiquitous Language** of the domain:
    - `Disease`, `Condition`, `Diagnosis`, not `Item`, `Record`, `Data`.
- Keep **Application layer thin** (per `Manifest.md` guidelines).
- Avoid:
    - Any import from `react`, `next`, or UI libs in Domain/Application.
    - Any direct HTTP calls in UI or Application (only via Infrastructure adapter).
    - Any framework-specific constructs (hooks, JSX) inside non-UI layers.
- Optionally, show how one could later wrap `GetAllDiseasesQueryHandler` inside a `CachedGetAllDiseasesQueryHandler` using a cache decorator (based on `FrontEnd.Architecture.md` cache section), but:
    - Do not pollute the main handler with cache logic.
    - Keep cache packaging in Infrastructure or cross-cutting `core/cache`.

---

### 7. خروجی مورد انتظار (فرمت پاسخ)

In your answer:

1. Start with a **short high-level description** (1–2 paragraphs) of the use case `GetAllDiseases` in this domain context (Expert, Condition Catalog).
2. Then provide the **full TypeScript code**, separated by sections with comments like:

   ```ts
   // src/modules/disease/application/queries/get-all-diseases/get-all-diseases.query.ts
   ```

   And so on for each file.

3. After code, write a **clear step-by-step explanation of the flow** from UI down to Infrastructure and back.
4. Make sure the code is **ready to copy-paste**, with minimal assumptions, and consistent with this architecture.

---

### 8. Use Case کنونی

Now, using all rules above and grounding your design in:

- `FeatureList.md` (Condition Management section)
- `UseCase.md` (UC-15, UC-16 and related)
- `PRD.md` (overall system goals and constraints)
- `Manifest.md` (DDD concepts, layered architecture, repositories)
- `FrontEnd.Architecture.md` (Next.js + DDD + CQRS + Vertical Slice + Mediator + Cache)

**Design and implement the full Query use case: `GetAllDiseases`.**

Produce the answer **now**.
