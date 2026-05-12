import type { DiseaseSeverity } from "@/modules/disease";

export const severityLabel: Record<DiseaseSeverity, string> = {
  mild: "خفیف",
  moderate: "متوسط",
  severe: "شدید",
};

export const statisticLabelMap: Record<string, string> = {
  prevalence: "شیوع",
  ageRange: "رده سنی",
  gender: "جنسیت",
  chronic: "وضعیت مزمن",
};

export const getSeverityVariant = (severity: DiseaseSeverity) => {
  switch (severity) {
    case "mild":
      return "success" as const;
    case "moderate":
      return "warning" as const;
    case "severe":
      return "error" as const;
  }
};
