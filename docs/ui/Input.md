عالی!  
حالا می‌رویم سراغ **Inputs & Form Fields**؛ یکی از مهم‌ترین و حساس‌ترین کامپوننت‌ها در یک اپ درمان پوست، چون دقت ثبت داده برای Expert بسیار مهم است.

در این بخش، یک **سیستم کامل و استاندارد** برای ورودی‌ها طراحی می‌کنم که:

- مطابق Domain درمان پوست باشد
- قابل‌پیاده‌سازی در Next.js / React
- مناسب Figma
- دارای Validation مخصوص داده‌های پزشکی
- مناسب موبایل (touch optimized)
- با خطاهای استاندارد حوزه سلامت

کاملاً ساختاریافته جلو می‌رویم.

------------------------------------------------------------
# 🔵 فاز طراحی Inputs & Forms
## ساختار کلی
1. انواع Input
2. حالات (States)
3. Validation و پیام‌های خطا
4. قوانین UX در اپ سلامت
5. Design Specs
6. کد Next.js + Tailwind (کاملاً ماژولار)
7. Form Patterns مخصوص درمان پوست

------------------------------------------------------------
# 🟦 1) انواع Input
ما در سیستم درمان پوست با ۹ مدل ورودی اصلی سروکار داریم.

## 1) Text Input (ساده)
برای:
- نام بیمار
- شماره پرونده
- شهر / نام کلینیک

ویژگی‌ها:
- ارتفاع 44px
- padding: 12px
- radius: 10px

---

## 2) Textarea
برای:
- توضیحات درباره وضعیت پوست
- یادداشت پزشک
- گزارش پس از درمان

---

## 3) Number Input
برای داده‌های *کاملاً پزشکی*:
- درصد پیشرفت درمان
- تعداد جلسات
- سطح خشکی (0–10)

**نکته مهم (بهترین Practice حوزه پزشکی):**  
• دکمه افزایش/کاهش باید روشن و دقیق باشد  
• ورودی عددی نباید اجازه ورودی متن غیرعددی بدهد

---

## 4) Select
برای:
- نوع بیماری (Acne، Melasma…)
- نوع پوست
- شدت ضایعه

ویژگی UX:  
• در موبایل، modal bottom sheet باز شود  
• در دسکتاپ dropdown

---

## 5) Date Picker
برای:
- تاریخ شروع درمان
- تاریخ هر جلسه
- تاریخ استفاده از محصول

ویژگی مهم درمان:  
• بیمار نباید بتواند تاریخ آینده انتخاب کند

---

## 6) Radio Button
برای مقادیر از پیش تعریف‌شده پزشکی:
- جنسیت
- ناحیه درمان
- میزان التهاب (Low / Medium / High)

این نوع ورودی در پزشکی بسیار پرکاربرد است.

---

## 7) Checkbox
برای:
- تأیید بیمار
- اجازه استفاده از عکس
- شرایط و قوانین

---

## 8) Switch
برای:
- فعال/غیرفعال بودن یک برنامه درمانی
- وضعیت یادآور مصرف محصول

---

## 9) File/Image Upload
برای:  
**آپلود عکس قبل/بعد درمان**  
این یکی از حیاتی‌ترین Inputs سیستم درمان پوست است.

ویژگی‌ها:
- Drag & drop
- امکان گرفتن عکس مستقیم
- پردازش اولیه تصویر (Crop)
- نمایش Preview

------------------------------------------------------------
# 🟧 2) حالات (States)

هر فیلد باید ۶ حالت داشته باشد:

- Default
- Hover
- Focus
- Filled
- Error
- Disabled

### مثال برای Text Input:

Default:
- Border: `#E3E7E9`

Focus:
- Border: Primary 500
- Ring: 2px rgba(primary, 0.15)

Error:
- Border: Error 600
- Ring: Error 300

Disabled:
- Background: `#F1F3F4`
- Text: Gray-600

------------------------------------------------------------
# 🟥 3) Validation و پیام‌های خطا
در سیستم سلامت، پیام خطا باید:

- دقیق
- غیرترساننده
- بدون بار اضطرابی
- قابل‌فهم
- مرتبط با داده پزشکی

نمونه پیام‌های توصیه‌شده:

- «لطفاً نوع پوست را انتخاب کنید.»
- «تاریخ آینده قابل انتخاب نیست.»
- «عدد باید بین ۰ تا ۱۰ باشد.»
- «آپلود عکس ضروری است.»
- «لطفاً یک مقدار معتبر وارد کنید.»

------------------------------------------------------------
# 🟫 4) قوانین UX مخصوص اپ درمان پوست
این بخش **بسیار مهم** است.

1) فیلدهای مربوط به درمان باید **گروه‌بندی** شوند
- اطلاعات پایه بیمار
- اطلاعات پوست
- تاریخچه درمان
- عکس‌ها

2) تمرکز باید همیشه روی یک ورودی باشد (Single focus)  
   کاربر – و حتی پزشک – نباید درگیر فرم شلوغ شود.

3) ورودی‌های خطا دار باید **توضیح کوتاه و دقیق** داشته باشند  
   نه پیام‌های گنگ.

4) فرم‌های پزشکی باید **Auto-save** داشته باشند  
   (برای آینده: می‌توانیم در DDD یک Aggregate مخصوص Draft Treatment تعریف کنیم.)

5) آپلود عکس باید همیشه در بالای فرم باشد  
   (چون مهم‌ترین ورودی حوزه پوست است.)

------------------------------------------------------------
# 🟩 5) Design Specs (Figma-Ready)

Text Input
- Height: 44px
- Radius: 10px
- Border: 1px solid Gray-200
- Focus: border Primary-500 | ring Primary-200
- Label: 14px medium
- Helper: 12px regular

Textarea
- Radius: 10px
- Padding: 12
- Min height: 100px

Select
- Arrow icon: 20px
- Dropdown corner radius: 12px

Checkbox
- Size: 20px
- Radius: 6px

Switch
- Track: 32 × 18
- Thumb: 16px

------------------------------------------------------------
# 🟦 6) کد کامل Next.js + Tailwind
(Production ready – مقیاس‌پذیر با Variants)

### Text Input

```tsx
// components/ui/input.tsx
import { cn } from "@/lib/utils";

export const Input = ({ className, error, ...props }) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      <input
        className={cn(
          "h-11 w-full rounded-[10px] border px-3 text-sm outline-none transition-all",
          "border-gray-200 bg-white",
          "focus:border-primary-500 focus:ring-2 focus:ring-primary-200",
          error && "border-error-600 focus:ring-error-200",
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-error-600">{error}</p>}
    </div>
  );
};
```

### Textarea

```tsx
// components/ui/textarea.tsx
export const Textarea = ({ className, error, ...props }) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      <textarea
        className={cn(
          "w-full rounded-[10px] min-h-[100px] border px-3 py-2 text-sm outline-none",
          "border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200",
          error && "border-error-600 focus:ring-error-200",
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-error-600">{error}</p>}
    </div>
  );
};
```

### Select (Headless UI)

```tsx
// components/ui/select.tsx
// recommended: use @headlessui/react <Listbox>
```

اگر خواستی نسخه کامل کدنویسی‌شده Select را هم ارائه می‌کنم (با AnimatePresence).

------------------------------------------------------------
# 🟦 7) الگوهای فرم مخصوص درمان پوست
این بخش مستقیماً از تجربه UX پزشکی استخراج شده.

## Pattern 1: فرم ثبت اطلاعات بیمار
- Input: نام
- Input: سن
- Radio: جنسیت
- Select: نوع پوست
- Textarea: توضیحات
- Image Upload: عکس پایه پوست

## Pattern 2: اطلاعات جلسات درمانی
- Date Picker
- Number Input (شدت التهاب)
- Select (نوع درمان / محصول)
- Textarea
- Image Upload (قبل/بعد)

## Pattern 3: فرم تحلیل پوست
- فقط سه نوع ورودی:  
  • عکس  
  • سطح رطوبت (0–100)  
  • شدت مشکلات
