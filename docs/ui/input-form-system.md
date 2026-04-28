# Inputs & Form Fields - SkinCare UI Kit

## Types

- Text Input: بیمار، پرونده، کلینیک
- Textarea: یادداشت پزشک و گزارش درمان
- Number Input: شدت، جلسات، پیشرفت (همراه stepper)
- Select: بیماری، نوع پوست، شدت
- Date Input: تاریخ شروع/جلسه (پیش فرض بدون تاریخ آینده)
- Radio Group: جنسیت، ناحیه درمان، سطح التهاب
- Checkbox: رضایت بیمار، مجوز استفاده از عکس
- Switch: فعال بودن برنامه یا یادآور
- Image Upload: قبل/بعد درمان با drag and drop + preview

## Field States

- Default: `border-neutral-200`
- Hover: `border-neutral-300`
- Focus: `border-primary-500` + `ring-2 primary-200`
- Filled: همان حالت عادی با مقدار
- Error: `border-error-600` + `ring error`
- Disabled: `bg-neutral-100` + `text-neutral-600`

## Validation Copy (Medical tone)

- لطفا نوع پوست را انتخاب کنید.
- تاریخ آینده قابل انتخاب نیست.
- عدد باید بین 0 تا 10 باشد.
- آپلود عکس ضروری است.
- لطفا یک مقدار معتبر وارد کنید.

## UX Rules for Clinical Flow

- فرم درمانی در 4 گروه باشد: اطلاعات پایه، پوست، تاریخچه، تصاویر
- همزمان فقط یک نقطه تمرکز فعال باشد
- پیام خطا کوتاه، دقیق و بدون اضطراب
- برای Draft درمان Auto-save در نظر گرفته شود
- بخش آپلود تصویر در بالای فرم نمایش داده شود

## Implementation Paths

- Text input: `src/shared/ui/input/Input.tsx`
- Select: `src/shared/ui/select/Select.tsx`
- Extended controls: `src/shared/ui/form`
- Form grouping for clinical sections: `src/shared/ui/form/ClinicalFormGroup.tsx`
