import {IRequest} from "@/core";
import {GetAllDiseasesResponse} from "./GetAllDiseasesResponse";

export class GetAllDiseasesQuery implements IRequest<GetAllDiseasesResponse[]> {
  readonly requestType = 'GetAllDiseasesQuery'
}
