export type HomeDiseaseSeverity = "mild" | "moderate" | "severe";

export interface HomeDiseaseVM {
  id: string;
  title: string;
  subtitle: string;
  severityLabel: string;
  severityVariant: "success" | "warning" | "error";
  prevalenceText: string;
  categoryLabel: string;
  countDisplay: string;
}

export interface HomeRankedDisease {
  id: string;
  name: string;
  severity: HomeDiseaseSeverity;
  category: string;
  prevalence: string;
  symptoms: string[];
  count: number;
}
