# ✅ اول یک سؤال بنیادی:
## آیا در این سیستم «حذف فیزیکی» داریم؟

بر اساس **SkinCare.md**:

> «هیچ داده‌ای حذف نمی‌شود. هر تغییر، هر تصمیم و هر اقدام به‌عنوان بخشی از داستان درمان کلاینت ذخیره می‌شود.»

این جمله خیلی مهم است.

همچنین در:

### ✅ UC-40 — Record Domain Events
> ثبت تمام تغییرات به صورت Event

### ✅ US-27 — Event Audit
> No state mutation without event  
> Event replay supported

یعنی:

- ❌ Hard Delete (DELETE FROM table)
- ❌ فیزیکی پاک کردن رکورد
- ✅ Event-based mutation
- ✅ Soft Delete یا Deactivation
- ✅ قابلیت Rebuild

---

# ✅ پس نتیجه قطعی:

در این سیستم:

> ✅ DeleteDisease = «غیرفعال‌سازی بیماری»  
> ❌ نه حذف فیزیکی

---

# ✅ آیا در FeatureList اشاره‌ای به حذف داریم؟

برویم به:

## FeatureList.md → Condition Catalog

کارشناس می‌تواند:

- تعریف بیماری جدید
- ویرایش بیماری
- تعیین ویژگی‌های مرتبط
- تعیین درمان‌های پیشنهادی
- ✅ فعال/غیرفعال کردن بیماری

هیچ‌جا نگفته:
- حذف بیماری

✅ فقط Active / Inactive

---

# ✅ UseCase.md بررسی

در بخش Condition Management:

- UC-15 — Create Condition
- UC-16 — Update Condition

هیچ UC برای Delete نداریم.

این خیلی مهم است.

وقتی در UseCase لیست رسمی پروژه Delete وجود ندارد،
یعنی:

> حذف فیزیکی جزو دامنه نیست.

---

# ✅ UserStory.md بررسی

در EPIC 6 — Condition Master Data:

US-12 — Manage Conditions

Acceptance Criteria:
- Condition has duration & attributes
- `ConditionCreated`
- `ConditionUpdated`

باز هم:
❌ هیچ `ConditionDeleted`
❌ هیچ `ConditionRemoved`

---

# ✅ نتیجه تحلیل رسمی از اسناد

در این پروژه:

DeleteDisease به‌صورت Hard Delete وجود ندارد.

آنچه وجود دارد:

> ✅ DeactivateCondition

---

# ✅ چرا حذف خطرناک است؟ (Domain Reasoning grounded)

Disease یک Catalog Aggregate است که:

1. در Diagnosis Engine استفاده می‌شود (UC-11)
2. در Confirm Condition استفاده می‌شود (UC-13)
3. در Treatment Definition لینک می‌شود (UC-17)
4. در Package Planning استفاده می‌شود (UC-20)

اگر Hard Delete کنیم:

- Diagnosisهای قبلی invalid می‌شوند
- Event Replay مشکل پیدا می‌کند
- تاریخچه کلاینت ناقص می‌شود
- Integrity از بین می‌رود

و طبق:

> «هیچ داده‌ای حذف نمی‌شود.»

پس حذف = نقض مستقیم SkinCare.md

---

# ✅ تعریف صحیح یوزکیس

## ✅ DeactivateCondition (جایگزین Delete)

### Actor:
Expert

### هدف:
خارج کردن یک بیماری از چرخه پیشنهاد و استفاده جدید

### اثر:
- در Diagnosis جدید پیشنهاد نشود
- در UI نمایش داده نشود (در لیست فعال)
- اما:
    - در تاریخچه باقی بماند
    - در Diagnosisهای قبلی معتبر بماند
    - Event Replay سالم بماند

---

# ✅ Event مورد نیاز

بر اساس US-27:

باید Event داشته باشیم.

پس:

```
ConditionDeactivated
```

و احتمالاً:

```
ConditionReactivated
```

چون فعال/غیرفعال دوطرفه است.

---

# ✅ Invariants دامنه برای Deactivate

این بخش خیلی مهم است.

### 1️⃣ اگر بیماری در Diagnosisهای فعال استفاده شده باشد:
- اجازه Deactivate داریم ✅
- اما اجازه Hard Delete نداریم ❌

### 2️⃣ اگر بیماری در TreatmentDefinition لینک شده باشد:
- باز هم Deactivate ✅
- نه Delete ❌

### 3️⃣ اگر بیماری قبلاً Inactive است:
- Deactivate دوباره ممنوع ❌
- باید خطای Domain بدهیم

---

# ✅ مدل Domain Aggregate (Conceptual)

```ts
class Disease {
  id: DiseaseId;
  name: string;
  category: string;
  durationInDays: number;
  isActive: boolean;
  domainEvents: DomainEvent[];

  deactivate() {
     if (!this.isActive) {
        throw new ConditionAlreadyInactiveError();
     }

     this.isActive = false;
     this.addDomainEvent(
        new ConditionDeactivatedEvent(this.id)
     );
  }

  reactivate() {
     if (this.isActive) {
        throw new ConditionAlreadyActiveError();
     }

     this.isActive = true;
     this.addDomainEvent(
        new ConditionReactivatedEvent(this.id)
     );
  }
}
```

✅ هیچ delete() نداریم.

---

# ✅ ساختار Vertical Slice برای Deactivate

```
modules/disease
   domain
      disease.aggregate.ts
      events
         condition-deactivated.event.ts
   application
      commands
         deactivate-disease
            deactivate-disease.command.ts
            deactivate-disease.handler.ts
   infrastructure
      disease.repository.ts
   ui
      hooks
         use-deactivate-disease.ts
```

---

# ✅ Command Definition

```
DeactivateDiseaseCommand {
   diseaseId: string
}
```

---

# ✅ Flow کامل CQRS

```
Expert UI
   ↓
useDeactivateDisease()
   ↓
mediator.send()
   ↓
DeactivateDiseaseCommandHandler
   ↓
repository.getById()
   ↓
aggregate.deactivate()
   ↓
repository.save()
   ↓
return success
```

---

# ✅ تأثیر در Diagnosis Engine

بر اساس:

UC-11 — Calculate Condition Match

Diagnosis باید فقط بیماری‌های:

```
isActive = true
```

را در محاسبه در نظر بگیرد.

Inactiveها:
- فقط در تاریخچه نمایش داده شوند
- در پیشنهاد جدید نباشند

---

# ✅ تفاوت Delete vs Deactivate در این پروژه

| رفتار | مجاز؟ | دلیل |
|--------|--------|--------|
| Hard Delete | ❌ | نقض Audit |
| Soft Delete | ✅ | مطابق FeatureList |
| Event Delete | ✅ | ConditionDeactivated |
| Reactivation | ✅ | منطقی و امن |

---

# ✅ آیا باید Delete API داشته باشیم؟

اگر منظور:
- DELETE /diseases/:id

✅ می‌تواند وجود داشته باشد  
اما رفتار آن باید:

```
PATCH → isActive = false
```

باشد، نه remove row.

---

# ✅ نتیجه نهایی کاملاً grounded

بر اساس:

- ✅ FeatureList.md
- ✅ UseCase.md
- ✅ UserStory.md
- ✅ SkinCare.md
- ✅ UC-40 Event Recording
- ✅ US-27 Audit

در این سیستم:

> ✅ DeleteDisease به معنی DeactivateDisease است  
> ❌ حذف فیزیکی وجود ندارد  
> ✅ Event-driven mutation الزامی است  
> ✅ Event: ConditionDeactivated

---

# ✅ پیشنهاد معماری حرفه‌ای‌تر

بهتر است نام یوزکیس را اصلاً Delete نگذاریم.

به‌جای آن:

```
DeactivateCondition
ReactivateCondition
```

چون:

در Domain زبان اهمیت دارد  
و Delete بار معنایی اشتباه دارد.