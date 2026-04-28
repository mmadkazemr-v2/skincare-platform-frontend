# Button System - SkinCare UI Kit

## 1) Tokens

- Radius default: `10px`
- Radius icon: `50%`
- Padding md: `12px 16px`
- Padding lg: `14px 20px`
- Padding icon: `10px`
- Label: `14px`, `500`, بدون all-caps

## 2) Variants

- `primary`: اکشن اصلی هر صفحه
- `secondary`: اکشن مهم اما غیر اصلی
- `text`: اکشن سبک (ویرایش/مشاهده بیشتر)
- `destructive`: حذف یا لغو حساس
- `iconFilled` / `iconOutline` / `iconGhost`: برای back/info/close

## 3) States

- `default`: حالت پایه
- `hover`: افزایش کنتراست
- `active`: کاهش روشنایی
- `disabled`: `opacity: 0.45` بدون تعامل
- `loading`: اسپینر مرکزی + متن نیمه‌شفاف

Primary state colors:

- default: `#4CAF93`
- hover: `#46A786`
- pressed: `#3D9276`

## 4) Clinical Rules

- اکشن‌های درمانی حساس باید دو مرحله‌ای باشند (با تایید Modal)
- اکشن‌های Skin Analysis با `primary` نمایش داده شوند
- فرم‌های ثبت اطلاعات بیمار با `secondary` نمایش داده شوند
- فاصله عمودی بین دکمه‌های درمانی: `16px`
- دکمه روی تصویر پوست قرار نگیرد

## 5) Figma-Ready Specs

- Primary: `44px` height, radius `10px`, padding `12/16`, shadow soft
- Secondary: border `1px primary-500`, height `44px`
- Text: بدون min-width، padding صفر، focus ring فعال
- Icon: `40x40`, icon `20px`

## 6) Mapping to Code

- Component: `src/shared/ui/button/Button.tsx`
- Foundation tokens: `tailwind.config.ts`
- Shared tokens: `src/shared/config/design-tokens.ts`
