## 🟦 Modals / Sheets Design System
در اپ **درمان و مدیریت پوست**، Modal و Sheet نقش بسیار مهمی دارند چون:

- نمایش **جزئیات تحلیل پوست**
- **آپلود عکس قبل/بعد**
- **ثبت جلسه درمان**
- **هشدارهای پزشکی**
- **انتخاب نوع درمان / محصول**

در طراحی UX سلامت، استفاده درست از Modal بسیار حیاتی است چون اگر اشتباه طراحی شود **باعث قطع تمرکز پزشک یا کاربر** می‌شود.

در این طراحی ما دو نوع اصلی داریم:

- **Modal (Dialog)** → برای کارهای مهم و تصمیم‌گیری
- **Sheet (Bottom / Side)** → برای تعامل سریع و انتخاب‌ها

---

# 1️⃣ اصول طراحی Modal در اپ سلامت

Modal باید:

- تمرکز کامل ایجاد کند
- اطلاعات حیاتی را واضح نشان دهد
- سریع بسته شود
- باعث اضطراب نشود

### موارد استفاده در سیستم درمان پوست

1️⃣ مشاهده نتیجه تحلیل پوست  
2️⃣ تأیید ثبت جلسه درمان  
3️⃣ مشاهده عکس با جزئیات  
4️⃣ هشدار پزشکی  
5️⃣ ویرایش اطلاعات بیمار

---

# 2️⃣ انواع Modal در این سیستم

### 1️⃣ Confirmation Modal
برای تصمیم‌های مهم

مثال:
- حذف جلسه درمان
- ثبت نهایی درمان

ساختار:

```
[Icon]

Title
Description

[Cancel]  [Confirm]
```

---

### 2️⃣ Image Analysis Modal

نمایش بزرگ تصویر پوست

```
[Large Image]

AI Analysis Result
- Acne Level
- Pigmentation
- Redness

[Close]
```

---

### 3️⃣ Treatment Session Modal

برای ثبت جلسه درمان

```
Title

Date Picker
Treatment Type
Severity
Notes
Upload Image

[Cancel]   [Save]
```

---

### 4️⃣ Alert Modal

برای هشدار مهم

مثال:

- عکس آپلود نشده
- داده ناقص

```
⚠️ Warning

Title
Description

[OK]
```

---

# 3️⃣ Bottom Sheet (برای موبایل)

در اپ‌های پزشکی موبایل، **Bottom Sheet UX بهتری از Modal دارد**.

موارد استفاده:

- انتخاب نوع پوست
- انتخاب نوع درمان
- انتخاب محصول
- مشاهده گزینه‌ها

---

### Bottom Sheet Layout

```
Drag Handle

Title

Option
Option
Option

[Cancel]
```

---

# 4️⃣ Design Specs (Figma Ready)

### Modal Container

Width (Desktop)
```
480px
```

Mobile
```
90% width
```

Radius
```
16px
```

Padding
```
24px
```

Overlay
```
rgba(0,0,0,0.45)
```

Shadow
```
0 20px 40px rgba(0,0,0,0.15)
```

---

### Bottom Sheet

Radius
```
20px 20px 0 0
```

Height
```
auto
max 80vh
```

Handle
```
36px × 4px
```

---

# 5️⃣ UX Rules مخصوص اپ درمان پوست

### Rule 1
Modal نباید بیشتر از **یک تصمیم** از کاربر بگیرد.

---

### Rule 2
Modal برای **ورودی طولانی** مناسب نیست  
→ بهتر است Sheet یا صفحه جدید باز شود.

---

### Rule 3
تصاویر پوست باید در Modal **Zoomable** باشند.

---

### Rule 4
هیچ Modal نباید **اطلاعات درمانی را از بین ببرد**  
(اصل حفظ تاریخچه در سیستم شما)

---

# 6️⃣ کد Modal (Next.js + Tailwind)

### Base Modal Component

```tsx
// components/ui/modal.tsx

import { Dialog } from "@headlessui/react";

export const Modal = ({ open, onClose, children }) => {
  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">

      <div className="fixed inset-0 bg-black/40" />

      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="w-full max-w-md rounded-[16px] bg-white p-6 shadow-xl">
          {children}
        </Dialog.Panel>
      </div>

    </Dialog>
  );
};
```

---

# 7️⃣ Confirmation Modal Example

```tsx
<Modal open={open} onClose={setOpen}>
  <div className="flex flex-col gap-4">

    <h3 className="text-lg font-semibold">
      حذف جلسه درمان
    </h3>

    <p className="text-sm text-gray-600">
      آیا مطمئن هستید می‌خواهید این جلسه را حذف کنید؟
    </p>

    <div className="flex gap-3 justify-end">
      <button className="btn-secondary">
        انصراف
      </button>

      <button className="btn-danger">
        حذف
      </button>
    </div>

  </div>
</Modal>
```

---

# 8️⃣ Bottom Sheet Component

```tsx
// components/ui/bottom-sheet.tsx

export const BottomSheet = ({ children }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[20px] p-4 shadow-xl">
      
      <div className="w-10 h-1 bg-gray-300 rounded mx-auto mb-4" />

      {children}

    </div>
  );
};
```

---

# 9️⃣ مثال واقعی در اپ شما

### انتخاب نوع پوست

Bottom Sheet:

```
Select Skin Type

• Oily
• Dry
• Combination
• Sensitive

Cancel
```

---

### مشاهده نتیجه تحلیل پوست

Modal:

```
[Skin Image]

Acne: Medium
Pigmentation: Low
Redness: High

Recommendation:
Hydrating treatment
```

---

# 🔟 ارتباط با Domain Model

Modal برای **Command Execution** استفاده می‌شود.

مثال:

```
CreateTreatmentSessionCommand
UpdatePatientInfoCommand
UploadSkinImageCommand
```

Modal در Application Layer:

```
UI → Command → Application Service → Domain
```

---

# ✅ نتیجه

در UI Kit ما اکنون داریم:

- Buttons ✅
- Inputs ✅
- Cards ✅
- Treatment History Card ✅
- Modals / Sheets ✅