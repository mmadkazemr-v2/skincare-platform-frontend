اول باید بفهمیم **این یوزکیس در این سیستم چه «نقشی» دارد**.

### از FeatureList.md
در بخش **مدیریت بیماری‌ها (Condition Catalog)**:

کارشناس می‌تواند:
- ✅ تعریف بیماری جدید
- تعیین ویژگی‌های مرتبط با بیماری
- تعیین درمان‌های پیشنهادی
- فعال/غیرفعال کردن بیماری

➡️ پس Disease:
- فقط یک «نام» نیست
- بخشی از **دانش تشخیصی سیستم** است
- ورودی مستقیم برای:
    - Diagnosis Engine
    - Treatment Definition
    - Treatment Planning

---

### از UseCase.md
#### UC-15 — Create Condition
Actor: **Expert**  
Data:
- Name
- Category
- Related Symptoms
- Related Skin Features
- Treatment Duration

➡️ این یعنی CreateDisease:
- **Master Data Creation**
- نه وابسته به Client
- نه وابسته به Session
- بلکه وابسته به **Catalog Knowledge**

---

### از UserStory.md
#### US-12 — Manage Conditions

Acceptance Criteria:
- Condition has duration & attributes
- ✅ `ConditionCreated` event exists

➡️ خیلی مهم:
> «ConditionCreated event exists»

یعنی:
- CreateDisease **باید Event تولید کند**
- این یوزکیس بخشی از **Audit / Event History** است
- فقط insert ساده در DB نیست

---

### از PRD.md
در Core Domain Structure:

Disease/Condition به‌صورت مستقیم Aggregate مستقل نیامده، اما:
- در Diagnosis Aggregate استفاده می‌شود
- در Treatment Definition استفاده می‌شود
- به‌عنوان **Master Knowledge** فرض شده

و از Business Vision:
- سیستم پایه‌ای برای AI و Diagnosis آینده است
- پس داده‌های Condition باید **ساخت‌یافته، معتبر و versionable** باشند

---

### از SkinCare.md
- سیستم جایگزین کارشناس نیست
- Expert تصمیم نهایی را می‌گیرد
- Disease creation یک **تصمیم تخصصی انسانی** است

➡️ پس CreateDisease:
- **System-initiated نیست**
- **Expert-initiated است**
- implicit automation ندارد

---

# 2️⃣ `CreateDisease` در معماری شما چه نوع Use Case است؟

بر اساس `FrontEnd.Architecture.md`:

✅ CQRS  
✅ Clean Architecture  
✅ DDD  
✅ Vertical Slice

بنابراین:

| ویژگی | وضعیت |
|----|----|
| Query؟ | ❌ |
| Command؟ | ✅ |
| State-changing؟ | ✅ |
| Aggregate creation؟ | ✅ |
| Event-producing؟ | ✅ |
| UI-driven? | ✅ (via Mediator) |

---

# 3️⃣ Disease / Condition به‌عنوان Aggregate

### سؤال مهم:
آیا Disease واقعاً Aggregate Root است؟

**پاسخ: بله، ۱۰۰٪**

دلایل grounded:

1. **Lifecycle مستقل**
    - بدون Client
    - بدون Diagnosis
    - بدون Session
2. **Invariants مخصوص خودش**
    - نام
    - دسته‌بندی
    - duration
    - uniqueness
3. **Event مستقل**
    - ConditionCreated
    - ConditionUpdated
4. **مصرف توسط Aggregateهای دیگر**
    - Diagnosis
    - Treatment

➡️ این تعریف کلاسیک **Catalog Aggregate** است.

---

# 4️⃣ داده‌های `CreateDisease` (grounded)

ترکیب داده‌ها از چند سند:

### Minimum (UC-15):
- name
- category
- relatedSymptomIds
- relatedSkinFeatureIds
- treatmentDurationInDays

### Extended (FeatureList + منطق سیستم):
- description (برای diagnosis explainability)
- suggestedTreatmentIds
- isActive (default = true)

✅ پس DTO نهایی معقول:

```ts
{
  name: string;
  category: string;
  description: string;
  relatedSymptomIds: string[];
  relatedSkinFeatureIds: string[];
  suggestedTreatmentIds: string[];
  treatmentDurationInDays: number;
}
```

---

# 5️⃣ Invariants واقعی `CreateDisease` (بر اساس PRD + UserStory)

این بخش خیلی مهم است؛ این‌ها چیزهایی هستند که CRUDها معمولاً ندارند.

### 5.1 Invariantهای صریح
(مستقیم از اسناد)

- Name الزامی است
- Category الزامی است
- Condition باید duration داشته باشد ✅ (US-12)
- Event `ConditionCreated` باید ثبت شود ✅

---

### 5.2 Invariantهای ضمنی ولی منطقی

این‌ها از **ماهیت دامنه** می‌آیند:

1. **نام بیماری نباید تکراری باشد**
    - Catalog است
    - Diagnosis Engine روی آن کار می‌کند
2. **duration باید >= 0**
    - درمان صفرروزه معنی‌دار است (مثلاً diagnosis-only)
    - منفی ❌
3. **duplicate ID در relationها ممنوع**
    - relatedSymptomIds
    - relatedSkinFeatureIds
4. **Disease در حالت active ایجاد می‌شود**
    - deactivate بعداً با Update یا Command جدا

---

# 6️⃣ Flow صحیح `CreateDisease` (DDD + CQRS)

```text
Expert UI (Form)
   ↓
useCreateDisease()
   ↓
mediator.send(CreateDiseaseCommand)
   ↓
CreateDiseaseCommandHandler
   ↓
IDiseaseRepository
   ↓
Disease.create(...)
   ↓
raise ConditionCreatedDomainEvent
   ↓
repository.save(disease)
   ↓
return { id, success }
```

❌ اشتباه رایج:
- UI مستقیم POST بزند
- Domain نداشته باشیم
- Event نداشته باشیم

---

# 7️⃣ چرا `CreateDisease` با `UpdateDisease` فرق ماهوی دارد؟

| CreateDisease | UpdateDisease |
|-------------|--------------|
| Aggregate creation | Aggregate mutation |
| uniqueness check | existence check |
| default state | existing state |
| initial event | update event |
| catalog bootstrap | catalog evolution |

به همین دلیل:
- **Command جدا**
- **Hook جدا**
- **Handler جدا**

---

# 8️⃣ Event: `ConditionCreated`

از UserStory.md:
> `ConditionCreated` event exists

این یعنی:

- حتی اگر Event Bus نداشته باشیم
- حتی اگر Event Sourcing کامل نکنیم

باید:
- Domain Event تعریف شود
- Aggregate آن را collect کند
- Infrastructure بتواند آن را persist کند

حداقل در طراحی.

---

# 9️⃣ جایگاه CreateDisease در Vertical Slice

```text
src/modules/disease/
 ├── domain/
 │   ├── disease.aggregate.ts
 │   ├── events/
 │   │   └── condition-created.event.ts
 │   └── errors/
 ├── application/
 │   └── commands/
 │       └── create-disease/
 │           ├── create-disease.command.ts
 │           ├── create-disease.handler.ts
 │           └── create-disease.result.ts
 ├── infrastructure/
 │   └── disease-api.repository.ts
 └── ui/
     ├── hooks/
     │   └── use-create-disease.ts
     └── components/
         └── disease-create-form.tsx
```

✅ کاملاً Vertical  
✅ کاملاً CQRS  
✅ کاملاً Clean

---

# 🔟 نتیجه‌گیری نهایی (خیلی مهم)

`CreateDisease` در این پروژه:

- ❌ یک فرم ساده CRUD نیست
- ✅ یک **Command دامنه‌ای**
- ✅ ایجادکننده **دانش تشخیصی سیستم**
- ✅ پایه‌ی Diagnosis Engine
- ✅ وابسته به Expert Judgment
- ✅ Event-producing
- ✅ Audit-friendly
- ✅ آینده‌نگر برای AI و Analytics