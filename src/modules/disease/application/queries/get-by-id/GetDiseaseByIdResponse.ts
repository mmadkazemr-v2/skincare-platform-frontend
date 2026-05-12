export interface GetDiseaseByIdResponse {
    id: string;
    name: string;
    englishName: string;
    category: string;
    description: string;
    severity: string;
    imageUrl?: string;
    prevalence: string;
}
