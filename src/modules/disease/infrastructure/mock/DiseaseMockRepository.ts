import type {IDiseaseCommandRepository} from '../../domain/repositories/IDiseaseCommandRepository';
import type {IDiseaseQueryRepository} from '../../application/ports/IDiseaseQueryRepository';
import type {GetDiseaseByIdResponse} from '../../application/queries/get-by-id/GetDiseaseByIdResponse';
import { Disease } from '../../domain/entities/Disease';
import { DiseaseDTO } from '../../api/disease.api';
import { DiseaseMapper } from '../mappers/DiseaseMapper';
import {DiseaseAggregate} from "@/modules/disease/domain/aggregates/DiseaseAggregate";
import {mapDiseaseDTOToAggregate} from "@/modules/disease/infrastructure/mappers/UpdateDiseaseMapper";

const STORAGE_KEY = 'disease_mock_db_v1';

const nowIso = () => new Date().toISOString();

const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

const createSeedDiseases = (): DiseaseDTO[] => {
  const timestamp = nowIso();

  return [
    {
      id: 'disease_acne',
      name: 'آکنه',
      englishName: 'Acne Vulgaris',
      category: 'التهابی',
      prevalence: 'بسیار شایع',
      description:
        'آکنه یک بیماری التهابی پوست است که در اثر انسداد فولیکول‌های مو و غدد چربی ایجاد می‌شود.',
      symptoms: ['جوش‌های قرمز', 'سرسیاه', 'سرسفید', 'التهاب'],
      causes: ['تولید بیش از حد چربی', 'تغییرات هورمونی', 'استرس'],
      treatments: [
        {
          type: 'موضعی',
          items: ['بنزوئیل پراکساید', 'رتینوئیدها', 'اسید سالیسیلیک'],
        },
        {
          type: 'خوراکی',
          items: ['آنتی بیوتیک', 'ایزوترتینوئین'],
        },
      ],
      prevention: ['شستشوی منظم صورت', 'عدم لمس صورت', 'استفاده از محصولات غیرکومدوژنیک'],
      statistics: {
        prevalence: '85% نوجوانان',
        ageRange: '12 تا 24 سال',
        gender: 'هر دو جنس',
        chronic: 'در صورت عدم درمان مزمن می‌شود',
      },
      severity: 'moderate',
      createdAt: timestamp,
      updatedAt: timestamp,
    },
    {
      id: 'disease_eczema',
      name: 'اگزما',
      englishName: 'Eczema',
      category: 'آلرژیک',
      prevalence: 'شایع',
      description: 'التهاب مزمن پوست همراه با خارش، خشکی و قرمزی.',
      symptoms: ['خارش شدید', 'قرمزی', 'خشکی پوست', 'پوسته پوسته شدن'],
      causes: ['زمینه ژنتیکی', 'آلرژن‌ها', 'اختلال سد دفاعی پوست'],
      treatments: [
        { type: 'موضعی', items: ['مرطوب کننده درمانی', 'کرم کورتونی'] },
        { type: 'سبک زندگی', items: ['کاهش محرک‌ها', 'پرهیز از شوینده قوی'] },
      ],
      prevention: ['مرطوب نگه داشتن پوست', 'پرهیز از مواد حساسیت‌زا'],
      statistics: {
        prevalence: '10% بزرگسالان',
        ageRange: 'کودکی تا بزرگسالی',
        gender: 'هر دو جنس',
        chronic: 'معمولاً عودکننده',
      },
      severity: 'moderate',
      createdAt: timestamp,
      updatedAt: timestamp,
    },
    {
      id: 'disease_psoriasis',
      name: 'پسوریازیس',
      englishName: 'Psoriasis',
      category: 'خودایمنی',
      prevalence: 'نسبتاً شایع',
      description: 'بیماری خودایمنی با پلاک‌های قرمز و پوسته نقره‌ای.',
      symptoms: ['پلاک قرمز', 'پوسته نقره‌ای', 'خارش', 'خشکی شدید'],
      causes: ['اختلال ایمنی', 'ژنتیک', 'استرس'],
      treatments: [
        { type: 'موضعی', items: ['ویتامین D موضعی', 'کورتیکواستروئید'] },
        { type: 'سیستمی', items: ['فتوتراپی', 'داروهای بیولوژیک'] },
      ],
      prevention: ['کنترل استرس', 'مرطوب سازی مداوم'],
      statistics: {
        prevalence: '2 تا 3 درصد جمعیت',
        ageRange: '15 تا 35 سال',
        gender: 'هر دو جنس',
        chronic: 'مزمن و قابل کنترل',
      },
      severity: 'severe',
      createdAt: timestamp,
      updatedAt: timestamp,
    },
    {
      id: 'disease_melasma',
      name: 'ملاسما',
      englishName: 'Melasma',
      category: 'رنگدانه‌ای',
      prevalence: 'شایع در خانم‌ها',
      description: 'لکه‌های قهوه‌ای متقارن معمولاً در ناحیه صورت.',
      symptoms: ['لکه قهوه‌ای', 'تیرگی پوست', 'الگوی متقارن'],
      causes: ['نور خورشید', 'تغییرات هورمونی', 'ژنتیک'],
      treatments: [
        { type: 'موضعی', items: ['هیدروکینون', 'ترکیبات روشن کننده'] },
        { type: 'کلینیکی', items: ['پیلینگ ملایم', 'لیزر انتخابی'] },
      ],
      prevention: ['ضدآفتاب روزانه', 'پرهیز از آفتاب مستقیم'],
      statistics: {
        prevalence: 'بیشتر در زنان 20 تا 40 سال',
        ageRange: '20 تا 45 سال',
        gender: 'عمدتاً زنان',
        chronic: 'قابل برگشت نسبی',
      },
      severity: 'mild',
      createdAt: timestamp,
      updatedAt: timestamp,
    },
    {
      id: 'disease_rosacea',
      name: 'روزاسه',
      englishName: 'Rosacea',
      category: 'التهابی',
      prevalence: 'شایع',
      description: 'قرمزی مزمن صورت همراه با حساسیت و گاهی ضایعات شبیه جوش.',
      symptoms: ['قرمزی پایدار', 'برافروختگی', 'حساسیت پوستی'],
      causes: ['اختلال عروقی', 'ژنتیک', 'محرک‌های محیطی'],
      treatments: [
        { type: 'موضعی', items: ['مترونیدازول', 'آزلائیک اسید'] },
        { type: 'کلینیکی', items: ['لیزر عروقی', 'نور درمانی'] },
      ],
      prevention: ['پرهیز از محرک غذایی', 'ضدآفتاب مناسب پوست حساس'],
      statistics: {
        prevalence: 'حدود 5% بزرگسالان',
        ageRange: '30 تا 50 سال',
        gender: 'کمی شایع‌تر در زنان',
        chronic: 'مزمن با دوره‌های عود',
      },
      severity: 'moderate',
      createdAt: timestamp,
      updatedAt: timestamp,
    },
  ];
};

let memoryDb: DiseaseDTO[] = createSeedDiseases();

const normalizeRecord = (record: Partial<DiseaseDTO>): DiseaseDTO => {
  const timestamp = nowIso();
  return {
    id: record.id || `disease_${Math.random().toString(36).slice(2, 8)}`,
    name: record.name || 'بیماری پوستی',
    englishName: record.englishName || record.name || 'Skin Condition',
    category: record.category || 'التهابی',
    prevalence: record.prevalence || 'نامشخص',
    description: record.description || 'توضیحات ثبت نشده است.',
    symptoms: record.symptoms || [],
    causes: record.causes || [],
    treatments: record.treatments || [],
    prevention: record.prevention || [],
    statistics: record.statistics || {
      prevalence: record.prevalence || 'نامشخص',
      ageRange: 'نامشخص',
      gender: 'نامشخص',
      chronic: 'نامشخص',
    },
    severity: record.severity || 'mild',
    imageUrl: record.imageUrl,
    createdAt: record.createdAt || timestamp,
    updatedAt: record.updatedAt || timestamp,
  };
};

const readDb = (): DiseaseDTO[] => {
  if (typeof window === 'undefined') {
    return clone(memoryDb).map(normalizeRecord);
  }

  const persisted = window.localStorage.getItem(STORAGE_KEY);
  if (!persisted) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryDb));
    return clone(memoryDb);
  }

  try {
    const parsed = JSON.parse(persisted) as DiseaseDTO[];
    if (!Array.isArray(parsed)) {
      throw new Error('Invalid disease mock payload');
    }
    const normalized = clone(parsed).map(normalizeRecord);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    return normalized;
  } catch {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryDb));
    return clone(memoryDb).map(normalizeRecord);
  }
};

const writeDb = (next: DiseaseDTO[]) => {
  memoryDb = clone(next);
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryDb));
};

export class DiseaseMockRepository implements IDiseaseCommandRepository, IDiseaseQueryRepository {
  async findAll(): Promise<Disease[]> {
    return DiseaseMapper.toDomainList(readDb());
  }

  async findById(id: string): Promise<GetDiseaseByIdResponse | null> {
    const disease = readDb().find((item) => item.id === id);
    if (!disease) {
      return null;
    }

    return {
      id: disease.id,
      name: disease.name,
      englishName: disease.englishName,
      category: disease.category,
      description: disease.description,
      severity: disease.severity,
      imageUrl: disease.imageUrl,
      prevalence: disease.prevalence,
    };
  }

  async findAggregateById(id: string): Promise<DiseaseAggregate | null> {
    const disease = readDb().find((item) => item.id === id);
    return disease ? mapDiseaseDTOToAggregate(disease) : null;
  }

  async findBySymptom(symptom: string): Promise<Disease[]> {
    const normalizedSymptom = symptom.trim().toLowerCase();
    const diseases = readDb().filter((item) =>
      item.symptoms.some((entry) => entry.toLowerCase().includes(normalizedSymptom))
    );
    return DiseaseMapper.toDomainList(diseases);
  }

  async create(disease: Disease): Promise<Disease> {
    const record = DiseaseMapper.toDTO(disease);
    const db = readDb();
    const nextRecord = normalizeRecord({
      ...record,
      createdAt: record.createdAt || nowIso(),
      updatedAt: nowIso(),
    });

    db.push(nextRecord);

    writeDb(db);
    return DiseaseMapper.toDomain(nextRecord);
  }

  async update(id: string, disease: Disease): Promise<Disease> {
    const db = readDb();
    const index = db.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new Error(`Disease with id "${id}" not found`);
    }

    const record = DiseaseMapper.toDTO(disease);
    const nextRecord: DiseaseDTO = {
      ...db[index],
      ...record,
      id,
      updatedAt: nowIso(),
    };

    db[index] = nextRecord;
    writeDb(db);
    return DiseaseMapper.toDomain(nextRecord);
  }

  async delete(id: string): Promise<void> {
    const next = readDb().filter((item) => item.id !== id);
    writeDb(next);
  }

  async save(disease: DiseaseAggregate): Promise<void> {
    const state = disease.toState();
    const db = readDb();
    const index = db.findIndex((item) => item.id === state.id);

    if (index === -1) {
      throw new Error(`Disease with id "${state.id}" not found`);
    }

    const current = db[index];
    db[index] = {
      ...current,
      name: state.name,
      englishName: state.name,
      category: state.category,
      description: state.description,
      symptoms: state.relatedSymptomIds,
      causes: state.relatedSkinFeatureIds,
      treatments: state.suggestedTreatmentIds.length
          ? [{type: 'پیشنهاد شده', items: state.suggestedTreatmentIds}]
          : [],
      updatedAt: state.updatedAt || nowIso(),
    };

    writeDb(db);
  }

}

export const diseaseMockRepository = new DiseaseMockRepository();
