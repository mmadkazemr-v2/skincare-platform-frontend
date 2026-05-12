import type {HomeDiseaseVM, HomeRankedDisease} from "../view-models/HomeDisease.vm";

const getSeverityLabel = (severity: HomeRankedDisease["severity"]) => {
    switch (severity) {
        case "mild":
            return "خفیف";
        case "moderate":
            return "متوسط";
        case "severe":
            return "شدید";
    }
};

const getSeverityVariant = (severity: HomeRankedDisease["severity"]) => {
    switch (severity) {
        case "mild":
            return "success" as const;
        case "moderate":
            return "warning" as const;
        case "severe":
            return "error" as const;
    }
};

export const mapHomeRankedDiseaseToVM = (disease: HomeRankedDisease): HomeDiseaseVM => ({
    id: disease.id,
    title: disease.name,
    subtitle: disease.category,
    severityLabel: getSeverityLabel(disease.severity),
    severityVariant: getSeverityVariant(disease.severity),
    prevalenceText: disease.prevalence,
    categoryLabel: disease.category,
    countDisplay: `${disease.count} مورد ثبت شده`,
});

export const mapHomeRankedDiseasesToVM = (diseases: HomeRankedDisease[]): HomeDiseaseVM[] =>
    diseases.map(mapHomeRankedDiseaseToVM);
