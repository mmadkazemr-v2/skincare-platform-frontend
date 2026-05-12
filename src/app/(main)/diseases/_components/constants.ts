import type { DiseaseForm, DiseaseView } from "./types";

export const BASE_CATEGORY_ORDER = ["التهابی", "آلرژیک", "خودایمنی", "رنگدانه‌ای"] as const;
export const BASE_CATEGORY_SET = new Set(BASE_CATEGORY_ORDER);

export const INITIAL_FORM: DiseaseForm = {
  name: "",
  nameEn: "",
  severity: "mild",
  category: "التهابی",
  description: "",
  symptoms: [],
  prevalence: "",
};

export const SEVERITY_META: Record<
  DiseaseView["severity"],
  { label: string; strip: string; chip: string }
> = {
  mild: {
    label: "خفیف",
    strip: "bg-success-600",
    chip: "bg-success-100 text-success-700 border border-success-100",
  },
  moderate: {
    label: "متوسط",
    strip: "bg-warning-500",
    chip: "bg-warning-50 text-warning-800 border border-warning-200",
  },
  severe: {
    label: "شدید",
    strip: "bg-error-600",
    chip: "bg-error-50 text-error-700 border border-error-200",
  },
};

export const CATEGORY_META: Record<string, { dot: string; badge: string }> = {
  "التهابی": {
    dot: "bg-error-500",
    badge: "bg-error-50 text-error-700",
  },
  "آلرژیک": {
    dot: "bg-warning-500",
    badge: "bg-warning-50 text-warning-800",
  },
  "خودایمنی": {
    dot: "bg-info",
    badge: "bg-secondary-50 text-secondary-700",
  },
  "رنگدانه‌ای": {
    dot: "bg-primary-600",
    badge: "bg-primary-50 text-primary-700",
  },
};

export const INPUT_CLASS_NAME =
  "w-full rounded-button border border-neutral-200 bg-white px-3 py-2.5 text-body2 text-neutral-800 placeholder:text-neutral-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-200";

export function buildFormDetails(form: DiseaseForm, cleanedSymptoms: string[]) {
  return {
    causes: [`نیازمند بررسی تخصصی برای ${form.name}`, "زمینه ژنتیکی یا هورمونی", "عوامل محیطی"],
    treatments: [
      {
        type: "موضعی",
        items: ["پاکسازی ملایم", "داروی موضعی مناسب پوست"],
      },
      {
        type: "مراقبت",
        items: ["استفاده مداوم از ضدآفتاب", "پیگیری دوره‌ای با متخصص"],
      },
    ],
    prevention: ["مراقبت روزانه منظم", "پرهیز از محرک‌های پوستی", "پیگیری درمان"],
    statistics: {
      prevalence: form.prevalence || "نامشخص",
      ageRange: "متغیر",
      gender: "هر دو جنس",
      chronic: "وابسته به نوع بیماری",
    },
    symptoms: cleanedSymptoms,
  };
}
