# معماری پروژه Skincare Platform Frontend

این پروژه با معماری **Clean Architecture + DDD + CQRS + Mediator Pattern** پیاده‌سازی شده است.

## ساختار کلی

```
src/
├── app/                     # Next.js App Router
│   ├── layout.tsx
│   ├── page.tsx
│   └── providers.tsx
│
├── core/                    # Shared Kernel
│   ├── http/               # HTTP Client (Fetch API)
│   ├── logging/            # Logger Interface & Implementations
│   ├── cache/              # Cache Interface & Implementations
│   ├── mediator/           # Mediator Pattern (CQRS)
│   ├── di/                 # Dependency Injection Container
│   ├── pipeline/           # Pipeline & Middlewares
│   ├── events/             # Event Bus
│   ├── query/              # React Query Configuration
│   ├── errors/             # Error Handling
│   ├── bootstrap/          # Application Bootstrap
│   └── types/              # Core Types
│
├── modules/                # Feature Modules (DDD)
│   └── disease/
│       ├── api/           # API Layer (DTOs & API Client)
│       ├── application/   # Application Layer
│       │   ├── commands/  # CQRS Commands (Write)
│       │   ├── queries/   # CQRS Queries (Read)
│       │   └── services/  # Application Services
│       ├── domain/        # Domain Layer
│       │   ├── entities/  # Domain Entities
│       │   └── repositories/ # Repository Interfaces
│       ├── infrastructure/ # Infrastructure Layer
│       │   ├── repositories/ # Repository Implementations
│       │   ├── mappers/   # DTO ↔ Domain Mappers
│       │   └── di/        # Module DI Setup
│       └── ui/            # Presentation Layer
│           ├── components/ # React Components
│           ├── hooks/     # React Hooks
│           └── pages/     # Page Components
│
├── shared/                # Shared Components & Utilities
│   ├── ui/               # UI Components
│   ├── hooks/            # React Hooks
│   ├── utils/            # Utility Functions
│   ├── lib/              # Libraries
│   └── types/            # Shared Types
│
└── config/               # Configuration
    ├── env.ts
    └── app.config.ts
```

## لایه‌های معماری

### 1. Core Layer (Shared Kernel)

#### HTTP Client
- **Abstraction**: `HttpClient` interface
- **Implementation**: Fetch API
- **Features**: Interceptors, Timeout, Error Handling
- **Location**: `core/http/`

#### Logging
- **Abstraction**: `ILogger` interface
- **Implementations**:
  - `ConsoleLogger` (Development)
  - `RemoteLogger` (Production - sends to backend)
  - `CompositeLogger` (Both)
- **Location**: `core/logging/`

#### Cache
- **Abstraction**: `ICache` interface
- **Implementations**:
  - `MemoryCache` (In-memory)
  - `LocalStorageCache` (Persistent)
- **Location**: `core/cache/`

#### Mediator (CQRS)
- **Pattern**: Mediator Pattern
- **Purpose**: Decoupling Commands/Queries from Handlers
- **Components**:
  - `IRequest<TResponse>` - Request interface
  - `IRequestHandler<TRequest, TResponse>` - Handler interface
  - `Mediator` - Central dispatcher
- **Location**: `core/mediator/`

#### Dependency Injection
- **Pattern**: Service Locator
- **Purpose**: Manage dependencies
- **Features**: Singleton, Factory, Instance registration
- **Location**: `core/di/`

#### Pipeline
- **Pattern**: Chain of Responsibility
- **Purpose**: Cross-cutting concerns
- **Middlewares**:
  - `LoggingMiddleware` - Log operations
  - `ErrorHandlingMiddleware` - Handle errors
  - `PerformanceMiddleware` - Monitor performance
- **Location**: `core/pipeline/`

#### Event Bus
- **Pattern**: Pub/Sub
- **Purpose**: Decoupled communication
- **Features**: on, off, emit, once
- **Location**: `core/events/`

### 2. Modules Layer (DDD)

هر ماژول شامل لایه‌های زیر است:

#### Domain Layer
- **Entities**: موجودیت‌های اصلی با Business Logic
- **Value Objects**: اشیاء ارزشی
- **Repository Interfaces**: تعریف قراردادها
- **مستقل از Infrastructure**

#### Application Layer
- **Commands**: عملیات نوشتن (CQRS)
  - `CreateDiseaseCommand`
  - `UpdateDiseaseCommand`
  - `DeleteDiseaseCommand`
- **Queries**: عملیات خواندن (CQRS)
  - `GetAllDiseasesQuery`
  - `GetDiseaseByIdQuery`
- **Services**: Orchestration
  - استفاده از Mediator برای dispatch

#### Infrastructure Layer
- **Repository Implementations**: پیاده‌سازی واقعی
- **Mappers**: تبدیل DTO ↔ Domain
- **DI Setup**: ثبت handlers در Mediator

#### API Layer
- **DTOs**: Data Transfer Objects
- **API Client**: ارتباط با Backend

#### UI Layer
- **Components**: React Components
- **Hooks**: React Query Hooks
- **Pages**: Page Components

### 3. Shared Layer
- **UI Components**: Button, Card, Modal, Toast, etc.
- **Hooks**: useToast, useEventBus, useViewport, etc.
- **Utils**: cn, sleep, deepMerge, formatDate, etc.
- **Lib**: Store (Zustand), PWA, Validator

## Flow داده

### Read Flow (Query)
```
UI Component
  → useQuery Hook
    → Service.getAll()
      → mediator.send(new GetAllQuery())
        → QueryHandler.handle()
          → Repository.findAll()
            → API Client
              → Backend
```

### Write Flow (Command)
```
UI Component
  → useMutation Hook
    → Service.create(data)
      → mediator.send(new CreateCommand(data))
        → CommandHandler.handle()
          → Repository.create()
            → API Client
              → Backend
```

## Patterns استفاده شده

### 1. Clean Architecture
- وابستگی‌ها به سمت داخل (Domain)
- Domain مستقل از Infrastructure
- UI مستقل از Business Logic

### 2. Domain-Driven Design (DDD)
- Feature-based Modules
- Rich Domain Models
- Repository Pattern
- Aggregate Roots

### 3. CQRS (Command Query Responsibility Segregation)
- جداسازی Read و Write
- Commands برای تغییر state
- Queries برای خواندن state

### 4. Mediator Pattern
- Decoupling بین UI و Handlers
- Central dispatcher
- Extensibility

### 5. Dependency Injection
- Loose coupling
- Testability
- Flexibility

### 6. Repository Pattern
- Abstraction دسترسی به داده
- Testability
- Swappable implementations

### 7. Mapper Pattern
- جداسازی DTO از Domain
- Clean boundaries

## State Management

### Zustand (UI State)
- وضعیت UI (sidebar, theme, language)
- وضعیت Authentication
- **نباید شامل Business Logic باشد**

### TanStack Query (Server State)
- Cache سمت کلاینت
- Automatic refetching
- Optimistic updates
- Background updates

## مزایای این معماری

1. **Testability**: هر لایه قابل تست مستقل است
2. **Maintainability**: کد تمیز و سازمان‌یافته
3. **Scalability**: افزودن feature جدید آسان است
4. **Flexibility**: تعویض implementations آسان است
5. **Low Coupling**: لایه‌ها به هم وابسته نیستند
6. **High Cohesion**: هر ماژول مسئولیت مشخص دارد

## Best Practices

1. **Domain را مستقل نگه دارید**
2. **از Mediator برای CQRS استفاده کنید**
3. **Business Logic را در Domain قرار دهید**
4. **از Mapper برای تبدیل DTO استفاده کنید**
5. **Repository Interface را در Domain تعریف کنید**
6. **از DI Container برای wiring استفاده کنید**
7. **Logging و Caching را از طریق Abstraction انجام دهید**

## توسعه ماژول جدید

برای ایجاد ماژول جدید:

1. کپی کردن Template از `modules/disease`
2. تغییر نام‌ها
3. پیاده‌سازی Domain Entities
4. پیاده‌سازی Repository Interface
5. پیاده‌سازی Commands و Queries
6. پیاده‌سازی Handlers
7. ثبت در DI Container
8. ایجاد UI Components و Hooks

## تکنولوژی‌ها

- **Next.js 15** - Framework
- **React 19** - UI Library
- **TypeScript** - Type Safety
- **TanStack Query** - Server State
- **Zustand** - UI State
- **Tailwind CSS** - Styling
- **Fetch API** - HTTP Client

## مستندات بیشتر

- [Frontend Architecture Document](docs/FrontEnd.Architecture.md)
- [Disease Module README](src/modules/disease/README.md)
