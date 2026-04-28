# 🔵 طراحی جامع Component: Buttons
(نسخه رسمی UI Kit اپ درمان پوست)

## ساختار اصلی شامل:
1. Tokenها (Spacing, Radius, Colors)
2. انواع دکمه‌ها
3. حالات دکمه‌ها
4. قوانین کاربردی در اپ سلامت
5. Design Specs (Figma‑Ready)
6. کد Next.js + Tailwind + Variants
7. الگوی استفاده (Do/Don’t)

-----------------------------------------
# 🟦 1) Button Tokens
دکمه‌ها دقیقاً بر پایه Foundation ساخته می‌شوند.

### Radius
- Default: 10px
- Circular: 50% (برای Icon Buttons)

### Padding
- Medium: 12px 16px
- Large: 14px 20px
- Icon: 10px

### Typography
- Label: 14px / Medium
- All caps: **نه** (برای حس آرامش)

-----------------------------------------
# 🟩 2) انواع دکمه‌ها
ما ۵ نوع اصلی داریم:

## 1) Primary Button
برای مهم‌ترین اکشن صفحه.

ویژگی‌ها:
- Background: Primary 600
- Text: White
- Shadow: خفیف (برای حس Care)

## 2) Secondary Button
اکشن مهم، اما نه اصلی.

- Border: 1px Primary 500
- Background: White
- Text: Primary 600

## 3) Tertiary / Text Button
برای اکشن‌های سبک مثل "ویرایش" یا "مشاهده بیشتر"

- Background: transparent
- Text: Primary 600
- بدون سایه و بدون Border

## 4) Icon Button
- Circular
- برای "Back"، "Info"، "Close"

Types:
- Filled
- Outline
- Ghost

## 5) Destructive Button
برای حذف یا لغو مهم

- Background: Error 600
- Text: White

-----------------------------------------
# 🟧 3) حالات دکمه‌ها (States)

| حالت | ویژگی |
|------|-------|
| Default | رنگ اصلی و سایز استاندارد |
| Hover | افزایش 4% در Contrast |
| Pressed | کاهش 10% Brightness |
| Disabled | شفافیت 45%، بدون سایه |
| Loading | اسپینر داخل دکمه، متن مخفی یا نیمه شفاف |

### مثال برای Primary:
- Hover: `#46A786`
- Pressed: `#3D9276`
- Disabled: `rgba(76, 175, 147, 0.45)`

-----------------------------------------
# 🟫 4) قوانین کاربردی در اپ سلامت و درمان پوست
(کاملاً مقتبس از تجربه UX در حوزه پزشکی)

1. اکشن‌های درمانی همیشه باید **دو مرحله‌ای** باشند  
   مثال: "حذف پرونده – دکمه اصلی" ممنوع  
   → باید Modal تأیید بیاید.

2. دکمه‌های مربوط به **Skin Analysis** همیشه باید Primary باشند  
   مثال: “انجام تحلیل جدید”

3. دکمه‌های مربوط به **ثبت اطلاعات بیمار** باید Secondary باشند  
   (برای جلوگیری از خطای ناخواسته)

4. فاصله دو دکمه در صفحات درمان: **16px عمودی**

5. هیچ دکمه‌ای نباید در نزدیک تصاویر پوست قرار بگیرد  
   (برای جلوگیری از پوشاندن با دست کاربر هنگام لمس)

-----------------------------------------
# 🟦 5) Design Specs (مناسب Figma)

### Primary
- Height: 44px
- Radius: 10px
- Padding: 12/16
- Font: 14 / Medium
- Shadow: 0px 2px 6px rgba(0,0,0,0.06)

### Secondary
- Border: 1px solid Primary 500
- Height: 44px

### Text
- Min width: none
- Padding: 0
- Underline: No
- Focus ring: Yes

### Icon
- Size: 40×40
- Icon size: 20px

-----------------------------------------
# 🟦 6) کد پیاده‌سازی (Next.js + Tailwind)

## نسخه کامل با Variants (highly scalable)

```tsx
// components/ui/button.tsx
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-[10px] font-medium transition-all disabled:opacity-45 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary: "bg-primary-600 text-white shadow-sm hover:bg-primary-700 active:bg-primary-800",
        secondary: "border border-primary-500 text-primary-600 bg-white hover:bg-primary-50 active:bg-primary-100",
        text: "text-primary-600 bg-transparent hover:text-primary-700",
        destructive: "bg-error-600 text-white hover:bg-error-700 active:bg-error-800",
        icon: "bg-gray-100 rounded-full hover:bg-gray-200 active:bg-gray-300",
      },
      size: {
        md: "h-11 px-4",
        lg: "h-12 px-5",
        icon: "h-10 w-10 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export function Button({ className, variant, size, ...props }) {
  return (
    <button className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}
```

-----------------------------------------
# 🟩 7) الگوی استفاده (Do / Don’t)

### Do
- برای اکشن اصلی صفحه همیشه یک Primary کافیست
- فاصله حداقل 16px بین دکمه‌ها
- بارگذاری (Loading) را واضح نشان بده

### Don’t
- Primary پشت سر هم قرار نده
- از رنگ قرمز فقط در Delete استفاده کن
- Text Button را برای اقدامات مهم استفاده نکن
