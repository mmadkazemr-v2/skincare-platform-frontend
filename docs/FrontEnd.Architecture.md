# مستند ابزارها و تکنولوژی‌ها
## پشته معماری فرانت‌اند (Next.js)

---

# ۱. نمای کلی

این سند ابزارها و تکنولوژی‌هایی که در معماری فرانت‌اند استفاده می‌شوند را تعریف می‌کند.

اهداف اصلی این پشته تکنولوژی عبارتند از:

- حفظ **مصرف کم منابع** و سازگاری با سرور **۱ vCPU / ۲GB RAM**
- ایجاد **Coupling کم بین لایه‌های اپلیکیشن**
- پشتیبانی از **Clean Architecture، DDD و CQRS**
- فراهم کردن **قابلیت مشاهده (Observability) و اشکال‌زدایی**
- ارائه **مکانیزم‌های مقیاس‌پذیر برای Caching**

سیستم به گونه‌ای طراحی می‌شود که **لایه‌های Domain و Application مستقل از ابزارها و فریم‌ورک‌های خارجی باشند**.

---

# ۲. فریم‌ورک اصلی

## Next.js

Next.js به عنوان فریم‌ورک اصلی فرانت‌اند استفاده خواهد شد.

دلایل انتخاب:

- اکوسیستم React
- مسیریابی داخلی (Built-in Routing)
- پشتیبانی از خروجی استاتیک
- بهینه‌سازی برای محیط پروداکشن
- تجربه توسعه‌دهنده مناسب

---

## استراتژی پیکربندی

پروژه با استفاده از **Static Export Mode** ساخته و منتشر خواهد شد.

فرآیند Build:

```
next build
next export
```

خروجی نهایی شامل:

- فایل‌های HTML استاتیک
- فایل‌های JavaScript استاتیک
- سازگار با CDN
- بدون نیاز به اجرای Node.js روی سرور

این روش مصرف منابع سرور را به شکل قابل توجهی کاهش می‌دهد.

---

# ۳. زبان برنامه‌نویسی

## TypeScript

TypeScript به عنوان زبان اصلی پروژه استفاده می‌شود.

دلایل انتخاب:

- تایپ‌دهی قوی
- نگهداری بهتر کد
- Refactoring ایمن‌تر
- سازگاری با اصول Domain-Driven Design

تمام بخش‌های سیستم باید با **Strict TypeScript Mode** نوشته شوند.

---

# ۴. مدیریت State

## Zustand

Zustand برای **مدیریت State مربوط به رابط کاربری** استفاده می‌شود.

محدوده استفاده:

- وضعیت UI
- وضعیت session
- وضعیت تعامل کامپوننت‌ها

Zustand **نباید شامل منطق Domain باشد**.

تمام منطق Domain باید در **لایه Application** قرار بگیرد.

دلایل انتخاب:

- حداقل Boilerplate
- حجم Bundle بسیار کم
- API ساده
- عملکرد سریع

---

# ۵. دریافت داده و Cache سمت کلاینت

## TanStack Query (React Query)

TanStack Query برای موارد زیر استفاده می‌شود:

- دریافت داده از API
- جلوگیری از درخواست‌های تکراری
- بروزرسانی داده در پس‌زمینه
- مدیریت Cache سمت کلاینت

مزایا:

- caching خودکار
- مدیریت stale data
- retry خودکار درخواست‌ها
- مدیریت وضعیت loading

TanStack Query از طریق **لایه Query در Application Layer** یکپارچه می‌شود.

---

# ۶. کلاینت HTTP

## Fetch API (ترجیحی)

**Fetch API** بومی مرورگر به عنوان کلاینت HTTP پیش‌فرض استفاده خواهد شد.

دلایل انتخاب:

- API بومی مرورگر
- عدم نیاز به وابستگی اضافی
- کاهش حجم Bundle

یک لایه abstraction سفارشی برای HTTP client تعریف می‌شود.

مثال:

```
core/http/http-client.ts
```

این abstraction امکان جایگزینی آسان در آینده را فراهم می‌کند، مانند:

- Axios
- GraphQL client
- RPC client

بدون اینکه منطق اپلیکیشن تغییر کند.

---

# ۷. سیستم لاگینگ

سیستم لاگینگ باید بر اساس **Abstraction** طراحی شود تا وابستگی به ابزار خاصی ایجاد نشود.

---

## Logger Interface

تعریف شده در:

```
core/logging/logger.ts
```

مسئولیت‌ها:

- ثبت لاگ‌های اپلیکیشن
- گزارش خطاها
- کمک به اشکال‌زدایی

---

## پیاده‌سازی‌های Logger

### Console Logger

لاگر اصلی در محیط توسعه.

ویژگی‌ها:

- بسیار سبک
- بدون وابستگی خارجی
- استفاده از console مرورگر

---

### Remote API Logger

برای گزارش خطاهای مهم در محیط پروداکشن استفاده می‌شود.

فرانت‌اند خطاهای حیاتی را به سیستم لاگینگ بک‌اند ارسال می‌کند.

نمونه endpoint:

```
POST /api/logs/frontend
```

بک‌اند لاگ‌ها را به سیستم مانیتورینگ ارسال می‌کند.

ابزارهای سمت سرور:

- Serilog
- Loki
- Grafana

این طراحی باعث می‌شود از ابزارهای سنگین مانیتورینگ در فرانت‌اند استفاده نشود.

---

# ۸. سیستم Caching

Caching باید با استفاده از **Decorator Pattern** پیاده‌سازی شود تا منطق اصلی کسب‌وکار تمیز باقی بماند.

---

## Cache Interface

تعریف شده در:

```
core/cache/cache.ts
```

مسئولیت‌ها:

- ذخیره نتایج Query
- caching داده‌های موقت
- جلوگیری از درخواست‌های تکراری API

---

## پیاده‌سازی‌های Cache

### Memory Cache

با استفاده از `Map` در جاوااسکریپت پیاده‌سازی می‌شود.

ویژگی‌ها:

- بسیار سبک
- سرعت دسترسی بسیار بالا
- مصرف حافظه کم

مناسب برای:

- caching کوتاه‌مدت
- بهینه‌سازی عملکرد

---

### Local Storage Cache

Caching دائمی با استفاده از:

- localStorage
- IndexedDB

موارد استفاده:

- نگهداری session
- داده‌های آفلاین
- تنظیمات کاربر

---

# ۹. Cache Decorator

Caching از طریق **Decorator ها در اطراف Query Handler ها** اعمال می‌شود.

جریان معماری:

```
UI
 ↓
Mediator
 ↓
Cache Decorator
 ↓
Query Handler
 ↓
Repository
```

مزایا:

- جداسازی کامل منطق caching از business logic
- قابلیت استفاده مجدد
- فعال یا غیرفعال کردن آسان caching

---

# ۱۰. Dependency Injection

برای جلوگیری از Coupling از یک **DI Container سبک** استفاده می‌شود.

محل قرارگیری:

```
core/di/container.ts
```

مسئولیت‌ها:

- ثبت سرویس‌ها
- Resolve کردن وابستگی‌ها
- ساخت گراف وابستگی اپلیکیشن

DI باعث می‌شود:

- coupling کم شود
- تست‌پذیری افزایش یابد
- پیاده‌سازی‌ها قابل تعویض باشند

---

# ۱۱. الگوی Mediator

Mediator برای هماهنگی بین UI و Handler های لایه Application استفاده می‌شود.

محل:

```
core/mediator
```

مسئولیت‌ها:

- dispatch کردن command ها
- dispatch کردن query ها
- decouple کردن UI از handlers

جریان معماری:

```
UI → Mediator → Command / Query Handler
```

---

# ۱۲. کتابخانه کامپوننت‌های UI

## Headless UI / Radix UI

این کتابخانه‌ها **کامپوننت‌های پایه قابل دسترس (Accessible UI Primitives)** را فراهم می‌کنند.

دلایل انتخاب:

- پشتیبانی از accessibility
- کامپوننت‌های composable
- انعطاف بالا در طراحی

استایل‌دهی با استفاده از:

- Tailwind CSS

---

# ۱۳. سیستم استایل‌دهی

## Tailwind CSS

Tailwind CSS برای استایل‌دهی رابط کاربری استفاده می‌شود.

دلایل انتخاب:

- رویکرد Utility-first
- حجم CSS کمتر
- سرعت بالاتر در توسعه UI

---

# ۱۴. مدیریت خطا

یک سیستم مدیریت خطای متمرکز پیاده‌سازی می‌شود.

مسئولیت‌ها:

- گرفتن خطاهای اپلیکیشن
- گزارش خطا به Logger
- نمایش UI جایگزین (Fallback UI)

مسیر انتشار خطا:

```
Application Layer → Logger → Monitoring System
```

---

# ۱۵. Observability در فرانت‌اند

استراتژی Observability در فرانت‌اند عمداً **سبک طراحی شده است**.

ابزارهای سنگین مانند:

- Datadog RUM
- Browser telemetry کامل

استفاده نمی‌شوند.

به جای آن:

- لاگ‌های فرانت‌اند به بک‌اند ارسال می‌شوند
- سیستم مانیتورینگ بک‌اند آن‌ها را جمع‌آوری می‌کند

پشته مانیتورینگ بک‌اند:

- **Serilog**
- **Loki**
- **Grafana**
- **Prometheus**

---

# ۱۶. ساختار پوشه‌ها

پروژه از **Vertical Slice Architecture** استفاده می‌کند.

```
src

core
   cache
   logging
   mediator
   http
   di

modules
   order
      domain
      application
      infrastructure
      ui

shared
   components
   hooks
   utils
```

---

# ۱۷. استراتژی عملکرد (Performance)

برای بهینه‌سازی عملکرد از تکنیک‌های زیر استفاده می‌شود:

- تولید سایت استاتیک
- caching سمت کلاینت
- لاگینگ سبک
- وابستگی‌های حداقلی
- حجم bundle کوچک

این معماری به گونه‌ای طراحی شده که در **سرورهای با منابع محدود** عملکرد خوبی داشته باشد.

---

# ۱۸. اصول معماری

قوانین زیر باید همیشه رعایت شوند:

1. Domain نباید به فریم‌ورک‌ها وابسته باشد.
2. Application نباید به ابزارهای Infrastructure وابسته باشد.
3. پیاده‌سازی‌های Infrastructure باید قابل تعویض باشند.
4. UI فقط مسئول orchestrate کردن command و query ها است.
5. caching باید از طریق decorator ها انجام شود.
6. logging باید از طریق interface ها abstraction شود.
7. dependency injection باید wiring سرویس‌ها را کنترل کند.

---

# ۱۹. توسعه‌پذیری در آینده

این معماری امکان اضافه شدن ابزارهای زیر را فراهم می‌کند:

- Sentry
- OpenTelemetry
- GraphQL
- CDN caching
- Edge Rendering

بدون اینکه لایه‌های Domain یا Application تحت تأثیر قرار بگیرند.

---

این پشته ابزارها یک **معماری فرانت‌اند تمیز، مقیاس‌پذیر و بهینه از نظر مصرف منابع** فراهم می‌کند که برای زیرساخت‌های کوچک بسیار مناسب است و در عین حال نگهداری و توسعه آن در بلندمدت ساده خواهد بود.

````
SkinCare.Platform.FrontEnd/
│
├── src/
│   ├── app/                     # Next.js app router
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── providers.tsx
│   │
│   ├── core/                    # Shared Kernel
│   │   ├── mediator/
│   │   ├── di/
│   │   ├── http/
│   │   ├── logging/
│   │   ├── cache/
│   │   └── types/
│   │
│   ├── modules/                 # Feature-based modules
│   │   └── disease/
│   │
│   ├── shared/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── ui/
│   │
│   └── config/
│       ├── env.ts
│       └── app.config.ts
│
├── public/
├── package.json
├── next.config.js
└── tsconfig.json
````