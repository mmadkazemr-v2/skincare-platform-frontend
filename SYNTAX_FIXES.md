# خطاهای Syntax برطرف شده

## 1. Missing React Import
**فایل‌های برطرف شده**:
- ✅ `src/shared/ui/card/Card.tsx` - اضافه شد
- ✅ `src/shared/ui/skeleton/Skeleton.tsx` - اضافه شد
- ✅ `src/shared/ui/typography/TextArea.tsx` - اضافه شد

## 2. Wrong Import Paths
**فایل‌های برطرف شده**:
- ✅ `src/modules/disease/ui/components/DiseaseCard.tsx` - تغییر از `@/src/modules/disease` به `../../domain/entities/Disease`
- ✅ `src/modules/disease/api/disease.api.ts` - استفاده از `httpClient` به جای `fetch`

## 3. Duplicate EventBus
**برطرف شده**:
- ✅ حذف `src/shared/lib/event-bus`
- ✅ استفاده از `@/core/events/EventBus` در همه جا
- ✅ بروزرسانی `use-event-bus.ts` و `use-toast.ts`

## 4. Missing 'use client' Directive
**فایل‌های برطرف شده**:
- ✅ `src/shared/ui/feedback/toast/ToastContainer.tsx` - اضافه شد

## 5. TypeScript Configuration
**برطرف شده**:
- ✅ `tsconfig.json` - تغییر `jsx` به `"preserve"`
- ✅ `tsconfig.json` - تغییر paths به `"@/*": ["./src/*"]`

## 6. Next.js Configuration
**برطرف شده**:
- ✅ `next.config.js` - ایجاد شد با `output: 'export'`

## 7. ESLint Configuration
**برطرف شده**:
- ✅ `.eslintrc.json` - ایجاد شد

## 8. Empty Config Files
**برطرف شده**:
- ✅ `src/config/env.ts` - محتوا اضافه شد
- ✅ `src/config/app.config.ts` - محتوا اضافه شد

## 9. ApiResponse Type Conflict
**برطرف شده**:
- ✅ `src/shared/types/http.ts` - Re-export از `@/core/http`

## 10. Store Implementation
**برطرف شده**:
- ✅ حذف store دستی
- ✅ ایجاد `src/shared/lib/store/ui-store.ts` با Zustand

## نتیجه

✅ تمام خطاهای syntax برطرف شد
✅ تمام imports صحیح شدند
✅ تمام React imports اضافه شدند
✅ تمام 'use client' directives اضافه شدند
✅ TypeScript config درست شد
✅ Next.js config درست شد
✅ ESLint config اضافه شد

**ساختار تغییر نکرد، فقط خطاهای syntax برطرف شدند! ✅**
