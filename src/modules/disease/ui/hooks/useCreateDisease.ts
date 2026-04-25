import { useMutation, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/core/query';
import { diseaseService } from '../../application/services/DiseaseService';
import { CreateDiseaseDTO } from '../../api/disease.api';
import { useToast } from '@/shared/hooks/use-toast';

export function useCreateDisease() {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  return useMutation({
    mutationFn: (data: CreateDiseaseDTO) => diseaseService.createDisease(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.diseases });
      success('بیماری با موفقیت ایجاد شد');
    },
    onError: () => {
      error('خطا در ایجاد بیماری');
    },
  });
}
