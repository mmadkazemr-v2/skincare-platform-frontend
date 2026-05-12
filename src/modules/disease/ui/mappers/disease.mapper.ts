import {GetAllDiseasesResult} from "../view-models/GetAllDiseasesResult"
import {GetAllDiseasesResponse} from "@/modules/disease/application/queries/get-all/GetAllDiseasesResponse";

export const mapDiseaseToResult = (
    item: GetAllDiseasesResponse
): GetAllDiseasesResult => ({
    id: item.id,
    name: item.name,
    category: item.category,
    severity: item.severity === "mild" ? 1 : item.severity === "moderate" ? 2 : 3,
    imageUrl: item.imageUrl || null,
})

export const mapDiseasesToResult = (
    items: GetAllDiseasesResponse[]
): GetAllDiseasesResult[] => items.map(mapDiseaseToResult)
