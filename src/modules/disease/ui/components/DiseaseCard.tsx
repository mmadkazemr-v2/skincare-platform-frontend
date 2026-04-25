import React from 'react';
import { Disease } from '../../domain/entities/Disease';
import { Card } from '@/shared/ui/card/Card';

interface DiseaseCardProps {
  disease: Disease;
  onClick?: () => void;
}

export const DiseaseCard: React.FC<DiseaseCardProps> = ({ disease, onClick }) => {
  const severityColors = {
    mild: 'bg-green-100 text-green-800',
    moderate: 'bg-yellow-100 text-yellow-800',
    severe: 'bg-red-100 text-red-800',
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
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{disease.description}</p>
        <div className="flex flex-wrap gap-1">
          {disease.symptoms.slice(0, 3).map((symptom, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
            >
              {symptom}
            </span>
          ))}
          {disease.symptoms.length > 3 && (
            <span className="px-2 py-1 text-gray-500 text-xs">
              +{disease.symptoms.length - 3}
            </span>
          )}
        </div>
      </div>
    </Card>
  );
};
