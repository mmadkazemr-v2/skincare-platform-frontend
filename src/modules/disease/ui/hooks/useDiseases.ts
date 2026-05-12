"use client";

import {useQuery} from "@tanstack/react-query";
import {QUERY_KEYS, STALE_TIME} from "@/core/query";
import {mediator} from "@/core/mediator/Mediator";
import {GetAllDiseasesQuery} from "@/modules/disease/application/queries/get-all/GetAllDiseasesQuery";
import {GetAllDiseasesResponse} from "@/modules/disease/application/queries/get-all/GetAllDiseasesResponse";

export function useDiseases() {
    return useQuery<GetAllDiseasesResponse[], Error>({
        queryKey: QUERY_KEYS.diseases,
        queryFn: () => mediator.send<GetAllDiseasesResponse[]>(new GetAllDiseasesQuery()),
        staleTime: STALE_TIME.medium,
    });
}
