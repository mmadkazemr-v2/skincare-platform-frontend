# Disease Module

این ماژول با معماری **Clean Architecture + DDD + CQRS + Mediator** پیاده‌سازی شده است.

## ساختار

```
disease/
├── api/                    # API Layer
│   ├── disease.api.ts     # API Client (HttpClient)
│   └── index.ts
├── application/            # Application Layer
│   ├── commands/          # CQRS Commands (Write)
│   │   ├── CreateDiseaseCommand.ts
│   │   ├── UpdateDiseaseCommand.ts
│   │   └── DeleteDiseaseCommand.ts
│   ├── queries/           # CQRS Queries (Read)
│   │   ├── GetAllDiseasesQuery.ts
│   │   └── GetDiseaseByIdQuery.ts
│   └── services/          # Application Services
│       └── DiseaseService.ts
├── domain/                # Domain Layer
│   ├── entities/          # Domain Entities
│   │   └── Disease.ts
│   └── repositories/      # Repository Interfaces
│       └── DiseaseRepository.ts
├── infrastructure/        # Infrastructure Layer
│   ├── repositories/      # Repository Implementations
│   │   └── DiseaseRepositoryImpl.ts
│   ├── mappers/          # DTO ↔ Domain Mappers
│   │   └── DiseaseMapper.ts
│   └── di/               # DI Setup
│       └── setup.ts
└── ui/                   # Presentation Layer
    ├── components/       # React Components
    │   ├── DiseaseCard.tsx
    │   └── DiseaseList.tsx
    ├── hooks/           # React Hooks
    │   ├── useDiseases.ts
    │   └── useCreateDisease.ts
    └── pages/           # Page Components
        └── DiseasesPage.tsx
```

## استفاده

### در یک صفحه Next.js

```tsx
import { DiseasesPage } from '@/modules/disease';

export default function Page() {
  return <DiseasesPage />;
}
```

### استفاده از Hooks

```tsx
import { useDiseases, useCreateDisease } from '@/modules/disease';

function MyComponent() {
  const { data: diseases, isLoading } = useDiseases();
  const createDisease = useCreateDisease();
  
  // ...
}
```

### استفاده از Service (با Mediator)

```tsx
import { diseaseService } from '@/modules/disease';

// در یک async function
const diseases = await diseaseService.getAllDiseases();
const disease = await diseaseService.getDiseaseById('123');
```

## Flow داده

### Query (Read)
```
UI Component
  → useDiseases()
    → diseaseService.getAllDiseases()
      → mediator.send(new GetAllDiseasesQuery())
        → GetAllDiseasesQueryHandler.handle()
          → DiseaseRepository.findAll()
            → HttpClient.get('/diseases')
              → Backend API
```

### Command (Write)
```
UI Component
  → useCreateDisease()
    → diseaseService.createDisease(data)
      → mediator.send(new CreateDiseaseCommand(data))
        → CreateDiseaseCommandHandler.handle()
          → DiseaseRepository.create()
            → HttpClient.post('/diseases', data)
              → Backend API
```

## اصول معماری

1. **Dependency Rule**: وابستگی‌ها به سمت Domain
2. **CQRS**: Commands و Queries جدا
3. **Mediator**: Decoupling بین UI و Handlers
4. **Repository Pattern**: Abstraction دسترسی به داده
5. **Mapper Pattern**: جداسازی DTO از Domain
6. **DI Container**: Wiring dependencies

## توسعه

### افزودن Query جدید

1. ایجاد Query class در `application/queries/`
2. ایجاد QueryHandler
3. ثبت در `infrastructure/di/setup.ts`
4. استفاده در Service

### افزودن Command جدید

1. ایجاد Command class در `application/commands/`
2. ایجاد CommandHandler
3. ثبت در `infrastructure/di/setup.ts`
4. استفاده در Service

### افزودن UI Component

1. ایجاد Component در `ui/components/`
2. استفاده از Hooks موجود
3. Export در `index.ts`
