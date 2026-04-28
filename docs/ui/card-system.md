# Card System - SkinCare UI Kit

## Core Principles

- خوانایی سریع برای پزشک و اکسپرت
- اسکن‌پذیری بالا (Title + Summary + Key value + CTA)
- تصویرمحور در سناریوهای تحلیل پوست
- سایه نرم و ساختار تمیز

## Variants and States

- Variants: `default`, `elevated`, `highlighted`
- States: `default`, `hover`, `pressed`, `selected`, `disabled`
- Selected: `border-primary-500` + `ring-primary-200`

## Base Specs

- Radius: 12px (`rounded-card`)
- Padding: 16px (`p-4`)
- Internal gap: 12px (`space-y-3`)
- Default shadow: `shadow-soft`
- Hover: subtle lift + stronger shadow

## Clinical UX Rules

- کارت‌های تصویری: تصویر در بالای کارت
- نمایش تاریخ اجباری در کارت‌های دوره درمان
- نمایش عدد دقیق پیشرفت (مثلا `60%`)
- فاصله before/after برابر 4px (`gap-1`)

## Components

- Base card: `src/shared/ui/card/Card.tsx`
- Section helpers: `src/shared/ui/card/CardSections.tsx`
- Client card: `src/shared/ui/card/ClientCard.tsx`
- Analysis result: `src/shared/ui/card/AnalysisResultCard.tsx`
- Treatment history: `src/shared/ui/card/TreatmentHistoryCard.tsx`
- Action card: `src/shared/ui/card/ActionCard.tsx`
