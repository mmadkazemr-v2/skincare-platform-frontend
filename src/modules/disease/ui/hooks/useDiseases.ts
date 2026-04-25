import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/core/query';
import { diseaseService } from '../../application/services/DiseaseService';

export function useDiseases() {
  return useQuery({
    queryKey: QUERY_KEYS.diseases,
    queryFn: () => diseaseService.getAllDiseases(),
  });
}

export function useDisease(id: string) {
  return useQuery({
    queryKey: QUERY_KEYS.disease(id),
    queryFn: () => diseaseService.getDiseaseById(id),
    enabled: !!id,
  });
}
