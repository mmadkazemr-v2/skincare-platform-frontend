"use client";

import {useMutation} from "@tanstack/react-query";
import {queryClient} from "@/core/query/queryClient";
import {QUERY_KEYS} from "@/core/query/queryDefaults";
import {mediator} from "@/core/mediator/Mediator";
import {DeleteDiseaseCommand} from "@/modules/disease/application/commands/delete/DeleteDiseaseCommand";

export function useDeleteDisease() {
    return useMutation<void, Error, string>({
        mutationFn: (id) => mediator.send(new DeleteDiseaseCommand(id)),
        onSuccess: async (_result, id) => {
            await Promise.all([
                queryClient.invalidateQueries({queryKey: QUERY_KEYS.diseases}),
                queryClient.invalidateQueries({queryKey: QUERY_KEYS.disease(id)}),
            ]);
        },
    });
}
