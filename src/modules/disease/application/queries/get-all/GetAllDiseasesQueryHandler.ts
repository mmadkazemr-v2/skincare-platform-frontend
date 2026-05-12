import {GetAllDiseasesQuery} from "@/modules/disease/application/queries/get-all/GetAllDiseasesQuery";
import {IRequestHandler} from "@/core";
import {GetAllDiseasesResponse} from "@/modules/disease/application/queries/get-all/GetAllDiseasesResponse";
import {IDiseaseQueryRepository} from "@/modules/disease/application/ports/IDiseaseQueryRepository";

export class GetAllDiseasesQueryHandler
    implements IRequestHandler<GetAllDiseasesQuery, GetAllDiseasesResponse[]>
{
    constructor(private readonly repository: IDiseaseQueryRepository) {}

    async handle(_query: GetAllDiseasesQuery): Promise<GetAllDiseasesResponse[]> {
        const items = await this.repository.findAll();
        return items;
    }
}
