import { IRequestHandler } from "@/core/mediator/types"
import { GetDiseaseByIdQuery } from "./GetDiseaseByIdQuery"
import { GetDiseaseByIdResponse } from "./GetDiseaseByIdResponse"
import {IDiseaseQueryRepository} from "@/modules/disease/application/ports/IDiseaseQueryRepository";

export class GetDiseaseByIdQueryHandler
    implements IRequestHandler<GetDiseaseByIdQuery, GetDiseaseByIdResponse>
{
    constructor(private readonly repo: IDiseaseQueryRepository) {}

    async handle(query: GetDiseaseByIdQuery): Promise<GetDiseaseByIdResponse> {
        const dto = await this.repo.findById(query.id)

        if (!dto) {
            throw new Error("Disease not found")
        }

        return dto
    }
}
