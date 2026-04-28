عالی! پس می‌خواهیم **یک Design System کامل، استاندارد، مدرن و مخصوص اپ درمان پوست** بسازیم.  
من کار را **کاملاً مهندسی‌شده، لایه‌مند و ساختاریافته** جلو می‌برم تا خروجی قابل‌استفاده در Figma و پیاده‌سازی (Next.js / React Native) باشد.

--------------------------------------------------
# 🔵 فاز 1: ساختار کلی Design System
Design System ما شامل ۹ بخش اصلی است:

1. Foundation
    - Color System
    - Typography
    - Spacing & Grid
    - Radius / Shadows
    - Iconography Rules

2. Components
    - Buttons
    - Inputs / Forms
    - Cards
    - Lists
    - Navigation (Bottom / Sidebar)
    - Tags / Badges
    - Dialogs / Sheets

3. Patterns
    - Empty States
    - Error States
    - Loading
    - Success & Notifications

4. Layout Rules
    - Page structure
    - Sections
    - Composition

5. Motion
    - Micro interactions
    - Screen transitions

6. Imagery
    - Photos
    - Illustrations
    - Medical assets

7. Accessibility Rules

8. Tone & Emotion  
   (چطور حس مراقبت و آرامش ایجاد شود)

9. Tokens for Development  
   (برای پیاده‌سازی در Next.js / Tailwind / RN)

ما از **بخش 1 (Foundation)** شروع می‌کنیم.  
وقتی تمام شد، می‌رویم سراغ Components.

--------------------------------------------------
# 🟢 فاز 2: تعریف Foundation – مرحله 1

# 1) Color System (سیستم رنگ)
پالت رنگی را کاملاً علمی متناسب اپ درمان پوست طراحی کردم.

## Primary Colors
برای حس اعتماد + مراقبت + آرامش:

- Primary 600: `#4CAF93`
- Primary 500: `#57C2A1`
- Primary 400: `#6BD0B1`
- Primary 200: `#DFF4ED` (پس‌زمینه‌های ملایم)
- Primary 50: `#F3FBF8` (برای کارت‌های درمانی)

### کاربرد:
- دکمه اصلی
- CTA
- highlight داده‌های مهم

---

## Secondary Colors
برای ایجاد حس علمی و حرفه‌ای:

- Blue 600: `#5EA8E8`
- Blue 200: `#D7EBFB`

### کاربرد:
- لینک‌ها
- اطلاعات کمکی
- گراف‌ها

---

## Neutral Colors (خیلی مهم برای پزشکی)
برای ثبات و آرامش بصری:

- White: `#FFFFFF`
- Gray 50: `#F8FAFA`
- Gray 100: `#F1F3F4`
- Gray 200: `#E3E7E9`
- Gray 300: `#CBD2D6`
- Gray 600: `#6A7075`
- Gray 800: `#353A3D`
- Black: `#1F1F1F`

---

## Support Colors
برای نمایش وضعیت‌های درمانی:

- Success: `#4CC27E`
- Warning: `#FFB56B`
- Error: `#E57373`
- Info: `#6DB7F5`

---

## Skin Tone Colors (اختیاری ولی فوق‌العاده کاربردی)
برای استفاده در نمودارهای سلامت پوست:

- Skin 1: `#F1D2C2`
- Skin 2: `#E7C3A5`
- Skin 3: `#D9AE8B`
- Skin 4: `#C89A75`

---

# 2) Typography (تایپوگرافی)
برای حس آرامش و خوانایی:

## Font:
- **IRANYekan / Dana / Estedad**  
  هرکدام خواستی انتخاب کن، اما Dana امروزی‌تر است.

## Style Scale:
- H1: 24px – SemiBold
- H2: 20px – Medium
- H3: 18px – Medium
- Body 1: 16px – Regular
- Body 2: 14px – Regular
- Caption: 12px – Light

## Line Height:
- Headings: 130%
- Body: 150%
- Caption: 160%

این اعداد استاندارد سلامت هستند چون:
- استرس بصری کم
- خوانایی بالا
- حس آرامش

---

# 3) Spacing & Grid
سیستم فاصله‌گذاری:

- 4
- 8
- 12
- 16
- 24
- 32
- 48

### صفحه موبایل:
- padding sides: 16px
- header height: 56px
- bottom navigation: 64px

---

# 4) Radius
برای حس دوستانه و مراقبت، لبه‌ها باید نرم باشند.

- Small: 8px
- Medium: 12px
- Large: 16px
- Cards: 12px
- Buttons: 10–12px

---

# 5) Shadow System
برای اپ درمان نباید زیاد باشد:  
سایه خیلی نرم:

```
0px 2px 6px rgba(0, 0, 0, 0.06)
```

---

# 6) Iconography
باید:
- outline
- ساده
- بدون رنگ  
  باشند.

پیشنهاد:  
Feather Icons / Hero Icons