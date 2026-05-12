"use client";

import {useMutation} from "@tanstack/react-query";
import {queryClient} from "@/core/query/queryClient";
import {QUERY_KEYS} from "@/core/query/queryDefaults";
import {mediator} from "@/core/mediator/Mediator";
import {CreateDiseaseCommand} from "@/modules/disease/application/commands/create/CreateDiseaseCommand";
import type {CreateDiseaseDTO} from "@/modules/disease/api";
import {Disease} from "@/modules/disease/domain/entities/Disease";

export function useCreateDisease() {
    return useMutation<Disease, Error, CreateDiseaseDTO>({
        mutationFn: (input) => mediator.send(new CreateDiseaseCommand(input)),
        onSuccess: async () => {
            await queryClient.invalidateQueries({queryKey: QUERY_KEYS.diseases});
        },
    });
}
