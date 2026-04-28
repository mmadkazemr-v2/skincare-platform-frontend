import React from 'react';
import { Disease } from '@/modules/disease';
import { Card } from '@/shared/ui/card/Card';

interface DiseaseCardProps {
  disease: Disease;
  onClick?: () => void;
}

const DiseaseCard: React.FC<DiseaseCardProps> = ({ disease, onClick }) => {
  const severityColors = {
    mild: 'bg-success-100 text-success-800',
    moderate: 'bg-warning-100 text-warning-800',
    severe: 'bg-error-100 text-error-800',
  };

  return (
    <Card onClick={onClick} className="cursor-pointer hover:shadow-lg transition-shadow">
      {disease.imageUrl && (
        <img
          src={disease.imageUrl}
          alt={disease.name}
          className="w-full h-48 object-cover rounded-t-lg"
        />
      )}
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold">{disease.name}</h3>
          <span
            className={`px-2 py-1 text-xs rounded-full ${severityColors[disease.severity]}`}
          >
            {disease.severity}
          </span>
        </div>
        <p className="text-neutral-600 text-sm mb-3 line-clamp-2">{disease.description}</p>
        <div className="flex flex-wrap gap-1">
          {disease.symptoms.slice(0, 3).map((symptom, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-neutral-100 text-neutral-700 text-xs rounded"
            >
              {symptom}
            </span>
          ))}
          {disease.symptoms.length > 3 && (
            <span className="px-2 py-1 text-neutral-500 text-xs">
              +{disease.symptoms.length - 3}
            </span>
          )}
        </div>
      </div>
    </Card>
  );
};
export default DiseaseCard
