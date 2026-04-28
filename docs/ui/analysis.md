می‌رسیم به یکی از **هسته‌ای‌ترین کامپوننت‌ها در اپ درمان پوست**: **Cards**  
این کامپوننت‌ها در UX پزشکی نقش بسیار مهمی دارند چون:

- اطلاعات بیمار باید سریع خوانده شود
- نتایج تحلیل پوست باید با ساختاری منسجم نمایش داده شوند
- تاریخچه درمان باید *احساس پیشرفت* را منتقل کند
- پزشک باید بتواند اطلاعات را یک نگاه اسکن کند (Scannability)

پس من یک **سیستم کارت استاندارد، مقیاس‌پذیر، Figma-ready و Production-ready** طراحی می‌کنم.

ساختار کاملاً مهندسی:
1. اصول طراحی Card
2. انواع کارت‌ها
3. حالات (states)
4. Design Specs
5. قوانین UX مخصوص درمان پوست
6. الگوی Layout کارت‌ها
7. کد Next.js + Tailwind
8. نمونه ترکیب (Patient Card / Analysis Result Card)

------------------------------------------------------------
# 🟦 1) اصول طراحی کارت‌ها در اپ درمان پوست

### کیفیت‌های مورد نیاز
- «شفاف»
- «تمیز»
- «متمرکز بر تصویر»
- «پزشکی و علمی ولی دوستانه»

### ساختار پایه هر کارت:
- Container با radius: 12px
- Shadow خیلی نرم
- Padding استاندارد: 16px
- فاصله بین عناصر: 12px
- Header (اختیاری)
- Content
- Footer (اختیاری)

### رنگ کارت
- Card Default: `#FFFFFF`
- Card Elevated: Shadow
- Card Highlighted: Primary 50

------------------------------------------------------------
# 🟩 2) انواع کارت‌ها

ما در اپ درمان پوست به ۵ کارت اصلی نیاز داریم:

### 1) **Base Card** (کارت عمومی)
مناسب برای:
- بخش‌بندی محتوا
- مشخصات کوچک
- نمایش وضعیت‌ها

### 2) **Patient Card**
برای نمایش:
- نام بیمار
- سن
- نوع پوست
- آخرین وضعیت
- تصویر کوچک (Avatar پوست یا عکس بیمار)

### 3) **Analysis Result Card**
نمایش نتیجه تحلیل پوست:
- عکس قبل/بعد
- درصد پیشرفت
- مشکلات پوست
- شدت ضایعه
- رنگ‌های وضعیت (Success/Warning/Error)

### 4) **Treatment History Card**
نمایش:
- تاریخ جلسات
- نوع درمان
- تصویر قبل/بعد
- یادداشت پزشک
- میزان پیشرفت

### 5) **Action Card**
نوع CTA با تصویر یا آیکون  
برای:
- شروع تحلیل جدید
- تعریف جلسه جدید
- افزودن عکس جدید

------------------------------------------------------------
# 🟧 3) حالات کارت‌ها (States)

هر کارت باید حالت‌های زیر را داشته باشد:

- Default
- Hover
- Pressed (اگر کلیک‌پذیر)
- Selected
- Disabled (خیلی کم کاربرد)

مثال:
- Hover → افزایش سایه به 8px
- Pressed → scale 0.98
- Selected → border با Primary 500

------------------------------------------------------------
# 🟫 4) Design Specs (Figma-ready)

### Base Card
- Radius: 12px
- Shadow: `0 2px 6px rgba(0,0,0,0.05)`
- Padding: 16
- Gap داخلی: 12

### Patient Card
Height: بین 96 تا 120  
Layout:
- Avatar: 48px
- Title 16px medium
- Subtitle 14px regular
- Status Badge

### Analysis Result Card
- عکس: 100% width – radius 12
- Badge وضعیت: رنگ بسته به نتیجه
- Progress bar: Primary 600
- Layout:
    1. Header (title + date)
    2. Image
    3. Results
    4. Footer (View details)

### Treatment History Card
Grid عمودی
- تاریخ ↑
- نوع درمان
- عکس before-after در کنار هم
- توضیح کوتاه پزشک

------------------------------------------------------------
# 🟦 5) قوانین UX مخصوص حوزه درمان پوست

این بخش مهم است و کاملاً کارشناسی:

### 1) کارت‌هایی که تصویر پوست دارند، باید:
- تصویر را **در بالا** نمایش دهند
- نه در چپ یا راست  
  (چون پزشک باید تصویر را اول ببیند)

### 2) تاریخ‌ها باید همیشه قابل‌مشاهده باشند
(خیلی مهم در درمان دوره‌ای)

### 3) اعداد پیشرفت باید هرگز مبهم نباشند
مثال درست: «۶۰٪ پیشرفت»  
نه: «خوب شده»

### 4) کارت‌ها باید قابل اسکن باشند
هرکدام باید شامل:
- Title
- Summary
- Key value
- Call to action

### 5) عکس before/after باید با فاصله 4px از هم باشد
(تا درک سریع تفاوت آسان باشد)

------------------------------------------------------------
# 🟩 6) ساختار Layout کارت‌ها (Pattern)

### Layout A – “Image First”
برای تحلیل پوست
```
[Image]
[Title]
[Key Metrics]
[Description]
```

### Layout B – “Info First”
برای نمایش مشخصات بیمار
```
[Avatar]
[Name + Type of skin]
[Last update]
```

### Layout C – “Before / After”
```
[Before] | [After]
[Progress]
```

------------------------------------------------------------
# 🟦 7) کد Next.js + Tailwind (Production Ready)

### Base Card

```tsx
// components/ui/card.tsx
import { cn } from "@/lib/utils";

export const Card = ({ children, className, ...props }) => {
  return (
    <div
      className={cn(
        "bg-white rounded-[12px] shadow-sm p-4 border border-gray-100",
        "hover:shadow-md transition-all",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
```

### Patient Card

```tsx
// components/cards/patient-card.tsx
import { Card } from "@/components/ui/card";

export const PatientCard = ({ name, age, skinType, avatar, status }) => {
  return (
    <Card className="flex items-center gap-4">
      <img
        src={avatar}
        className="w-12 h-12 rounded-full object-cover"
      />

      <div className="flex flex-col">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-xs text-gray-600">{age} ساله • {skinType}</span>
      </div>

      <div className="ml-auto">
        <span className="text-xs text-primary-600">{status}</span>
      </div>
    </Card>
  );
};
```

### Analysis Result Card

```tsx
// components/cards/analysis-result-card.tsx
export const AnalysisResultCard = ({ image, progress, issues }) => {
  return (
    <Card className="flex flex-col gap-3">
      <img src={image} className="w-full rounded-[12px]" />

      <div>
        <p className="text-sm font-medium">نتیجه تحلیل پوست</p>
        <p className="text-xs text-gray-600">{issues}</p>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="h-2 bg-primary-600 rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>
    </Card>
  );
};
```

------------------------------------------------------------
# 🟪 8) نمونه ترکیب (بسیار مهم برای UI واقعی)

## 📌 Patient Overview Card
- Avatar
- نوع پوست
- مشکلات اصلی
- آخرین تحلیل
- CTA: "مشاهده پرونده"

## 📌 Analysis Summary Card
- تصویر
- درصد پیشرفت
- لیست مشکلات پوست
- رنگ وضعیت
- دکمه: “جزئیات”
