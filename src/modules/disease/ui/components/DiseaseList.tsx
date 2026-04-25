import React from 'react';
import { Disease } from '@/src/modules/disease';
import { DiseaseCard } from './DiseaseCard';
import { Spinner } from '@/shared/ui/feedback/spinner';

interface DiseaseListProps {
  diseases: Disease[];
  isLoading?: boolean;
  onDiseaseClick?: (disease: Disease) => void;
}

export const DiseaseList: React.FC<DiseaseListProps> = ({
  diseases,
  isLoading,
  onDiseaseClick,
}) => {
  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <Spinner size="lg" />
      </div>
    );
  }

  if (diseases.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        هیچ بیماری یافت نشد
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {diseases.map((disease) => (
        <DiseaseCard
          key={disease.id}
          disease={disease}
          onClick={() => onDiseaseClick?.(disease)}
        />
      ))}
    </div>
  );
};
