"use client";

import {useMutation} from "@tanstack/react-query";
import {mediator} from "@/core/mediator/Mediator";
import {queryClient} from "@/core/query/queryClient";
import {QUERY_KEYS} from "@/core/query/queryDefaults";
import {
    UpdateDiseaseCommand,
    type UpdateDiseaseCommandProps,
} from "@/modules/disease/application/commands/update/UpdateDiseaseCommand";
import type {UpdateDiseaseResult} from "@/modules/disease/application/commands/update/UpdateDiseaseResult";

export function useUpdateDisease() {
    return useMutation<UpdateDiseaseResult, Error, UpdateDiseaseCommandProps>({
        mutationFn: (input) => mediator.send(new UpdateDiseaseCommand(input)),
        onSuccess: async (_result, variables) => {
            await Promise.all([
                queryClient.invalidateQueries({queryKey: QUERY_KEYS.diseases}),
                queryClient.invalidateQueries({queryKey: QUERY_KEYS.disease(variables.id)}),
            ]);
        },
    });
}
