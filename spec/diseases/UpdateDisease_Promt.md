# 1) برداشت دقیق از اسناد پروژه برای `UpdateDisease`

قبل از نوشتن پرامپت، باید دقیقاً روشن کنیم `UpdateDisease` در این پروژه چه معنایی دارد.

## 1.1. جایگاه بیزینسی Disease / Condition در پروژه

از `FeatureList.md`:

در بخش **مدیریت بیماری‌ها (Condition Catalog)**، کارشناس می‌تواند:

- تعریف بیماری جدید
- ویرایش بیماری
- تعیین ویژگی‌های مرتبط با بیماری
- تعیین درمان‌های پیشنهادی برای هر بیماری
- فعال/غیرفعال کردن بیماری

این یعنی `Disease` یا `Condition` در این سیستم:

- یک **Master Data / Catalog Aggregate** است
- توسط **Expert** مدیریت می‌شود
- ورودی مهم برای:
    - **Diagnosis Engine**
    - **Treatment Definition**
    - **Treatment Planning**
- باید قابلیت **فعال/غیرفعال شدن** داشته باشد
- فقط یک رکورد نمایشی ساده نیست، بلکه دانشی بیزینسی است که به بخش‌های دیگر سیستم سرویس می‌دهد

## 1.2. داده‌های اصلی Use Case از `UseCase.md`

از `UseCase.md`:

### UC-15 — Create Condition
Data:
- Name
- Category
- Related Symptoms
- Related Skin Features
- Treatment Duration

### UC-16 — Update Condition
Actor: Expert  
Description: ویرایش اطلاعات بیماری

این دو use case کنار هم مشخص می‌کنند که برای `UpdateDisease` حداقل باید توانایی به‌روزرسانی این داده‌ها را داشته باشیم:

- نام بیماری
- دسته‌بندی
- علائم مرتبط
- ویژگی‌های پوستی مرتبط
- مدت درمان

و با توجه به `FeatureList.md`، علاوه بر این‌ها باید پشتیبانی از:

- suggested treatments
- active/inactive

را هم در طراحی در نظر بگیریم.

## 1.3. داده‌ی رویدادمحور و حسابرسی

از `UserStory.md`:

### US-12 — Manage Conditions
Acceptance Criteria:
- Condition has duration & attributes
- `ConditionCreated` / `ConditionUpdated` events exist

این نکته بسیار مهم است. یعنی از نظر backlog و acceptance criteria:

- تغییر Disease باید **قابل audit** باشد
- رویداد `ConditionUpdated` باید وجود داشته باشد

همچنین از `UseCase.md`:
- UC-40 — Record Domain Events
- UC-41 — Rebuild Client State

و از `FeatureList.md`:
- سیستم تمام رویدادها را برای بازسازی پرونده درمان ذخیره می‌کند

نتیجه:
در سمت Command، ما باید طراحی را طوری انجام دهیم که:
- Command باعث تغییر Aggregate شود
- تغییر از طریق Domain Behavior انجام شود
- در صورت معماری event-based / event sourced، رویداد `ConditionUpdated` قابل تولید باشد
- حداقل در سطح طراحی، این موضوع در نظر گرفته شود

## 1.4. محدودیت مهم بیزینسی: سیستم جایگزین کارشناس نیست

از `SkinCare.md`:
- سیستم فقط ثبت، پیشنهاد، تحلیل و یادآوری انجام می‌دهد
- تصمیم نهایی همیشه با کارشناس است

این برای `UpdateDisease` مهم است، چون:
- تغییر Disease/Condition باید یک **Expert-driven action** باشد
- سیستم نباید خودکار Condition Catalog را mutate کند
- این use case از جنس **explicit expert command** است

## 1.5. قواعد معماری قطعی از `FrontEnd.Architecture.md`

این سند برای پرامپت `UpdateDisease` خیلی تعیین‌کننده است.

### اصل‌های قطعی:
- DDD
- Clean Architecture
- Vertical Slice Architecture
- CQRS
- Dependency Injection
- Decorator Pattern for caching
- Tool Independence

### لایه‌ها:
- **Domain**: pure TS, بدون وابستگی خارجی
- **Application**: Commands, Queries, Handlers, Ports
- **Infrastructure**: HTTP clients, repositories, logging, cache implementations
- **UI**: React، فقط orchestration

### CQRS:
- Command و Query جدا
- در Command side با Aggregate و Repository write-side کار می‌کنیم
- Query side برای ReadModel است

### Mediator:
- UI مستقیماً Handler را صدا نمی‌زند
- همه چیز از طریق mediator

### Caching:
- برای Query مناسب است
- در Handler نباید hard-coded شود
- برای `UpdateDisease` مهم‌تر از cache، **cache invalidation / consistency awareness** است

### Logging:
- abstraction-based
- سبک و قابل تعویض

## 1.6. قواعد DDD از `Manifest.md`

گرچه متن کامل `Manifest.md` اینجا page-by-page نيامده، ولی از خلاصه‌ی قبلی گفتگو و context این پروژه می‌دانیم که تأکید آن بر این‌هاست:

- Aggregate Root
- Repository abstraction
- Domain behavior
- Invariants
- Ubiquitous Language
- Domain purity
- Application thinness

بنابراین در `UpdateDisease`:
- `Disease` باید به‌عنوان **Aggregate Root** دیده شود
- تغییرات نباید به شکل patch آزاد و پراکنده در UI مدیریت شوند
- validationهای بیزینسی باید در **Domain** یا حداقل در مرز Application/Domain enforce شوند
- Repository write-side باید Aggregate را **load + save** کند، نه DTO را مستقیم replace کند

---

# 2) نتیجه‌گیری معماری برای `UpdateDisease`

پس `UpdateDisease` باید این شکلی طراحی شود:

## 2.1. Flow درست
```txt
React Form
  ↓
useUpdateDisease()
  ↓
mediator.send(new UpdateDiseaseCommand(...))
  ↓
UpdateDiseaseCommandHandler
  ↓
IDiseaseRepository
  ↓
load Disease aggregate
  ↓
aggregate.update(...)
  ↓
repository.save(disease)
  ↓
optional domain events / audit
  ↓
return command result
```

## 2.2. چرا این مهم است؟
چون `UpdateDisease` یک Query نیست که فقط DTO برگرداند.  
این یک **state-changing business operation** است و باید:

- روی Aggregate اجرا شود
- invariantها را حفظ کند
- event/audit friendly باشد
- با CQRS write-side هماهنگ باشد

## 2.3. چه چیزهایی باید احتمالاً آپدیت شوند؟
بر اساس اسناد:

- `name`
- `category`
- `description` (با اینکه در UC-15 صریح نیامده، ولی در FeatureList و کاربرد کاتالوگ منطقی است و در Query قبلی هم پذیرفته بودیم)
- `relatedSymptomIds`
- `relatedSkinFeatureIds`
- `suggestedTreatmentIds`
- `treatmentDurationInDays`
- `isActive`

## 2.4. چند invariant معقول و grounded
بر اساس اسناد و منطق بیزینسی پروژه، برای Command باید این نوع قواعد را در نظر گرفت:

- نام بیماری نباید خالی باشد
- category نباید خالی باشد
- treatmentDuration باید مثبت باشد یا حداقل صفر/بیشتر از صفر طبق rule انتخابی
- آرایه‌های relation نباید duplicate داشته باشند
- Disease باید قبل از update وجود داشته باشد
- فقط Expert مجاز به این عمل است
- تغییر باید auditable باشد (`ConditionUpdated`)

---

# 3) پرامپت نهایی و حرفه‌ای برای `UpdateDisease`

در ادامه، **پرامپت نهایی** را می‌دهم.  
این پرامپت دقیقاً برای تولید **Command Use Case `UpdateDisease`** طراحی شده و روی همین اسناد grounded است.

---

## ✅ PROMPT کامل برای طراحی Use Case
## `UpdateDisease`

(کل این متن را به‌عنوان یک پرامپت در GPT استفاده کن)

---

### 1. Role & Mission

You are a senior software architect and expert TypeScript developer.

You must design and implement a **Command use case** named `UpdateDisease` inside a frontend codebase that strictly follows:

- **Domain Driven Design (DDD)**
- **Clean Architecture**
- **CQRS**
- **Vertical Slice Architecture**
- **Mediator Pattern**
- **Dependency Injection**
- **Tool Independence**
- Compatible with **Next.js Static Export**

Your implementation must be grounded in the following project documents:

- `FeatureList.md`
- `UseCase.md`
- `UserStory.md`
- `PRD.md`
- `Manifest.md`
- `FrontEnd.Architecture.md`
- `SkinCare.md`

Do not generate a generic CRUD example.  
Design the use case according to this project’s actual business rules and architecture.

---

### 2. Business Context

The project is a **Skin Treatment Management System**.

Main actors:

- `Expert`
- `Client`
- `System`

From `FeatureList.md`, under **Condition Catalog**, the Expert can:

- define new diseases
- edit diseases
- define related skin features
- define suggested treatments for each disease
- activate/deactivate diseases

From `UseCase.md`:

- **UC-15 — Create Condition**
    - Data:
        - Name
        - Category
        - Related Symptoms
        - Related Skin Features
        - Treatment Duration

- **UC-16 — Update Condition**
    - Actor: Expert
    - Description: update disease/condition information

From `UserStory.md`:

- **US-12 — Manage Conditions**
    - Condition has duration & attributes
    - `ConditionCreated` / `ConditionUpdated` events exist

From `SkinCare.md`:

- The system supports the expert but does not replace expert judgment.
- Final decisions always belong to the Expert.

Therefore, `UpdateDisease` is:

- an **Expert-initiated business command**
- a **write-side use case**
- part of the **Condition Catalog / Master Data**
- important for diagnosis quality and treatment definition accuracy
- auditable and compatible with event recording

---

### 3. Architectural Rules

Strictly follow these architectural constraints from `FrontEnd.Architecture.md` and `Manifest.md`.

#### 3.1 Layer separation

##### Domain
Contains:
- Entities / Aggregates
- Value Objects
- Domain Errors
- Domain Services
- Domain Events

Rules:
- pure TypeScript only
- no React
- no Next.js
- no Axios / Fetch
- no cache implementation
- no logger implementation

##### Application
Contains:
- Commands
- Command Handlers
- Ports / Interfaces

Rules:
- knows Domain
- does NOT know Infrastructure details
- does NOT import React / Next / Axios / Fetch
- orchestrates use case execution
- remains thin

##### Infrastructure
Contains:
- repository implementations
- HTTP implementations
- logger implementations
- cache implementations if needed

##### UI
Contains:
- React components
- hooks
- form state
- user interaction

Rules:
- UI talks only to Application via **Mediator**
- UI must not directly call repositories
- UI must not contain business rules for Disease mutation

---

#### 3.2 CQRS rules

This use case is a **Command**, not a Query.

Therefore:

- It changes state
- It must act on the **write model**
- It must work with a **Domain Aggregate**
- It must use a **write-side repository**
- It must NOT return a query read model as its primary purpose

You may return:
- `void`
- or a small command result DTO such as:

```ts
interface UpdateDiseaseResult {
  id: string;
  success: true;
}
```

Prefer a minimal command result.

---

#### 3.3 Mediator rule

The UI must dispatch the command like this:

```ts
mediator.send(new UpdateDiseaseCommand(...))
```

The UI must never instantiate or call the handler directly.

---

#### 3.4 Vertical Slice rule

All artifacts must live inside the `disease` module, maintaining internal layering:

```txt
src/modules/disease/
  domain/
  application/
  infrastructure/
  ui/
```

The command use case must be located under:

```txt
src/modules/disease/application/commands/update-disease/
```

---

### 4. Domain Understanding for Disease / Condition

Model `Disease` (or `Condition`) as a **Domain Aggregate Root** in the master catalog.

Grounded on the project documents, the aggregate must support updating at least:

- `name`
- `category`
- `description`
- `relatedSymptomIds`
- `relatedSkinFeatureIds`
- `suggestedTreatmentIds`
- `treatmentDurationInDays`
- `isActive`

The domain language must reflect the project’s ubiquitous language:

- Disease / Condition
- Symptom
- Skin Feature
- Treatment
- Expert

Do not use weak generic names like:
- item
- data
- payload

---

### 5. Business Rules & Invariants

The implementation must include meaningful domain rules aligned with the project documents.

At minimum, enforce rules such as:

1. Disease must exist before update.
2. Name must not be empty.
3. Category must not be empty.
4. Treatment duration must be valid (positive integer or at least non-negative; choose a consistent rule and explain it).
5. Related IDs collections must not contain duplicates.
6. The update operation must be auditable and compatible with `ConditionUpdated` event recording.
7. Only Expert is conceptually allowed to perform this action (if authorization is out of scope for this frontend layer, explicitly state that authorization is assumed to be enforced upstream).

If you introduce additional invariants, they must remain consistent with:
- `FeatureList.md`
- `UseCase.md`
- `UserStory.md`
- the master-data nature of the aggregate

---

### 6. Required Output

You must generate **complete, copy-paste-ready TypeScript code** for all of the following.

---

#### 6.1 Domain Aggregate

Create or show the `Disease` aggregate root.

Suggested file:

```txt
src/modules/disease/domain/disease.aggregate.ts
```

It must:
- encapsulate disease state
- expose an `update(...)` method
- enforce invariants
- optionally collect a domain event such as `ConditionUpdatedDomainEvent`

If supporting domain events, keep it lightweight and framework-agnostic.

---

#### 6.2 Domain Errors

Create meaningful domain errors, for example:

- `DiseaseNotFoundError`
- `InvalidDiseaseNameError`
- `InvalidDiseaseCategoryError`
- `InvalidTreatmentDurationError`

Suggested location:

```txt
src/modules/disease/domain/errors/
```

---

#### 6.3 Command Class

Create:

```ts
UpdateDiseaseCommand
```

Location:

```txt
src/modules/disease/application/commands/update-disease/update-disease.command.ts
```

It must include the required update data:

```ts
type UpdateDiseaseCommandProps = {
  id: string;
  name: string;
  category: string;
  description: string;
  relatedSymptomIds: string[];
  relatedSkinFeatureIds: string[];
  suggestedTreatmentIds: string[];
  treatmentDurationInDays: number;
  isActive: boolean;
};
```

Use a class or immutable DTO style.

---

#### 6.4 Command Result

Create a small result DTO:

```ts
export interface UpdateDiseaseResult {
  id: string;
  success: true;
}
```

Location:

```txt
update-disease.result.ts
```

---

#### 6.5 Write Repository Interface

Create a write-side repository interface for the aggregate.

Example:

```ts
export interface IDiseaseRepository {
  findById(id: string): Promise<Disease | null>;
  save(disease: Disease): Promise<void>;
}
```

Location:

```txt
src/modules/disease/application/ports/disease.repository.ts
```

This repository is for the **write model**, not query DTOs.

---

#### 6.6 Command Handler

Create:

```ts
UpdateDiseaseCommandHandler
```

Location:

```txt
src/modules/disease/application/commands/update-disease/update-disease.handler.ts
```

It must:

- implement mediator handler contract
- load aggregate via `IDiseaseRepository`
- throw `DiseaseNotFoundError` if missing
- call aggregate’s `update(...)`
- persist via `save(...)`
- return `UpdateDiseaseResult`

Handler must remain thin and application-focused.

It must NOT:
- call HTTP directly
- contain React logic
- contain cache logic
- mix UI concerns

---

#### 6.7 Infrastructure Repository Implementation

Create an implementation such as:

```ts
DiseaseApiRepository
```

Location:

```txt
src/modules/disease/infrastructure/disease-api.repository.ts
```

It must:

- implement `IDiseaseRepository`
- use `HttpClient` abstraction from `core/http`
- load a disease from API
- map API response → Domain Aggregate
- save aggregate back via PUT/PATCH to an API endpoint like:

```txt
PUT /api/conditions/{id}
```

Important:
- Infrastructure may use raw JSON
- Application must not know the API shape
- mapping must be explicit

---

#### 6.8 Mapping Strategy

Show how Infrastructure maps:

- API response → `Disease` aggregate
- `Disease` aggregate → update request payload

Keep mapping explicit and isolated.

---

#### 6.9 Mediator & DI Registration

Show how to register:

- `IDiseaseRepository` → `DiseaseApiRepository`
- `UpdateDiseaseCommandHandler`
- mediator mapping for `UpdateDiseaseCommand`

Suggested location:

```txt
src/core/di/container.ts
```

A concise but realistic example is required.

---

#### 6.10 UI Hook

Create a UI hook:

```ts
useUpdateDisease
```

Location:

```txt
src/modules/disease/ui/hooks/use-update-disease.ts
```

Responsibilities:

- expose a mutation function like `updateDisease(input)`
- call `mediator.send(new UpdateDiseaseCommand(...))`
- manage:
    - loading
    - error
    - success

The hook must be use-case specific.  
Do not combine it with unrelated disease hooks.

---

#### 6.11 Example UI Form Usage

Provide a minimal React example such as:

```tsx
DiseaseEditForm
```

Location:

```txt
src/modules/disease/ui/components/disease-edit-form.tsx
```

It must:
- receive initial values
- use `useUpdateDisease`
- submit command through the hook
- keep business logic out of the component as much as possible

No need for a beautiful UI; architecture correctness is more important.

---

#### 6.12 Optional Domain Event

Optionally include a lightweight domain event like:

```ts
ConditionUpdatedDomainEvent
```

and show where it is raised conceptually.

Do not over-engineer an event bus unless necessary.

---

### 7. Important Design Decisions You Must Respect

#### 7.1 Command side uses Aggregate, not ReadModel

Do NOT implement `UpdateDisease` by sending a DTO directly from UI to API without loading an aggregate.  
This project follows DDD + CQRS, so the write path must respect the aggregate model.

#### 7.2 Thin Application, Rich Domain where appropriate

- validation related to invariants should live in Domain
- handler should orchestrate, not own business rules

#### 7.3 No framework leakage

There must be:
- no React in Application
- no HTTP in Application
- no Next.js in Domain
- no repository access from UI directly

#### 7.4 Query and Command separation

Do not mix `GetDiseaseByIdResponse` with the write aggregate.  
If the edit form uses `GetDiseaseById` to preload data, that is fine, but `UpdateDisease` itself must operate on the Domain Aggregate.

---

### 8. Logging & Caching Guidance

From `FrontEnd.Architecture.md`:

- caching uses decorator pattern
- logging uses abstraction
- application logic must remain clean

For this command:

- caching is generally not the main concern
- however, explain briefly that successful updates may require invalidating related query caches such as:
    - disease list cache
    - disease details cache

If you show logging, do so via an abstraction only, without binding to a concrete logger in Application.

---

### 9. Expected Response Format

In your answer:

1. Start with a **high-level explanation** of `UpdateDisease` in this business domain.
2. Then provide the **complete TypeScript code** section by section, each with file path comments, for example:

```ts
// src/modules/disease/application/commands/update/update.command.ts
```

3. After the code, provide a **detailed architectural explanation** covering:
    - why this is a Command
    - why aggregate loading is necessary
    - how this aligns with UC-16 and US-12
    - where invariants live
    - how mediator and DI fit
    - how UI remains decoupled
    - how cache invalidation should be considered after update

4. The code must be realistic, strict, and ready to copy-paste with minimal assumptions.

---

### 10. Execute Now

Using the real project context from:

- `FeatureList.md`
- `UseCase.md`
- `UserStory.md`
- `PRD.md`
- `Manifest.md`
- `FrontEnd.Architecture.md`
- `SkinCare.md`

Design and implement the full Command use case:

> `UpdateDisease`

Produce the answer now.

---

## ✅ پایان پرامپت

---

# 4) چرا این پرامپت نسبت به یک پرامپت CRUD معمولی بهتر است؟

چون این پرامپت صرفاً نمی‌گوید:
> “یک update command بساز”

بلکه دقیقاً مشخص می‌کند که:

## 4.1. چرا Disease فقط یک DTO نیست
با توجه به:
- Diagnosis Engine
- Suggested Treatments
- Related Symptoms
- Related Skin Features
- Active/Inactive state

Disease بخشی از knowledge model سیستم است، نه یک فرم ساده.

## 4.2. چرا باید Aggregate load شود
اگر بدون load aggregate مستقیم PUT بزنی:
- invariantها دور زده می‌شوند
- event/audit ضعیف می‌شود
- write model بی‌معنا می‌شود
- DDD فقط اسمی باقی می‌ماند

## 4.3. چرا Command Result کوچک است
چون در CQRS:
- هدف Command = تغییر state
- هدف Query = برگرداندن view/read data

پس برای `UpdateDisease` مناسب‌تر است که:
- یا `void`
- یا `{ id, success: true }`

برگردد، نه read model کامل.

## 4.4. چرا Hook جدا لازم است
طبق همان بحثی که قبلاً داشتیم:
- state و lifecycle مربوط به update با get فرق دارد
- loading/error/success مخصوص mutation است
- testability و readability بهتر می‌شود

---

# 5) چند نکته‌ی مهم که بهتر است در اجرای واقعی هم رعایت شوند

اگر خواستی بعداً خودِ کد را بسازیم، من پیشنهاد می‌کنم `UpdateDisease` را با این جزئیات پیاده کنیم:

## 5.1. Command Validation در دو سطح
### سطح 1: UI/Application validation سبک
برای UX:
- required fields
- shape checks

### سطح 2: Domain validation اصلی
برای invariant:
- empty name/category
- duplicate ids
- invalid duration

## 5.2. Suggested Treatments بهتر است optional but explicit باشد
چون در `FeatureList.md` آمده:
- تعیین درمان‌های پیشنهادی برای هر بیماری

پس باید در command حضور داشته باشد، حتی اگر API فعلی هنوز کامل آن را نگرفته باشد.

## 5.3. `isActive` را داخل UpdateDisease نگه دار
چون `FeatureList.md` صریحاً گفته:
- فعال/غیرفعال کردن بیماری

پس یا:
- داخل UpdateDisease
- یا به صورت Command جدا مثل `ActivateDisease` / `DeactivateDisease`

برای فاز فعلی، وجودش داخل `UpdateDisease` معقول است.

## 5.4. اگر PRD بیماری را بخشی از Diagnosis ecosystem می‌داند، تغییرش حساس است
یعنی هر آپدیت ممکن است روی:
- diagnosis suggestions
- treatment recommendation
- historical interpretation

اثر بگذارد.  
پس auditability مهم است و event `ConditionUpdated` بی‌دلیل در UserStory نیامده.