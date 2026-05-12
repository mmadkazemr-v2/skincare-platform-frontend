import { httpClient } from '@/core/http';
import { ApiResponse } from '@/core/http';

export interface DiseaseDTO {
  id: string;
  name: string;
  englishName: string;
  category: string;
  prevalence: string;
  description: string;
  symptoms: string[];
  causes?: string[];
  treatments?: Array<{
    type: string;
    items: string[];
  }>;
  prevention?: string[];
  statistics?: {
    prevalence: string;
    ageRange: string;
    gender: string;
    chronic: string;
  };
  severity: 'mild' | 'moderate' | 'severe';
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateDiseaseDTO {
  name: string;
  englishName: string;
  category: string;
  prevalence: string;
  description: string;
  symptoms: string[];
  causes?: string[];
  treatments?: Array<{
    type: string;
    items: string[];
  }>;
  prevention?: string[];
  statistics?: {
    prevalence: string;
    ageRange: string;
    gender: string;
    chronic: string;
  };
  severity: 'mild' | 'moderate' | 'severe';
  imageUrl?: string;
}

export interface UpdateDiseaseDTO {
  name?: string;
  englishName: string;
  category?: string;
  prevalence?: string;
  description?: string;
  symptoms?: string[];
  causes?: string[];
  treatments?: Array<{
    type: string;
    items: string[];
  }>;
  prevention?: string[];
  statistics?: {
    prevalence: string;
    ageRange: string;
    gender: string;
    chronic: string;
  };
  severity?: 'mild' | 'moderate' | 'severe';
  imageUrl?: string;
}

export const diseaseApi = {
  async getAll(): Promise<ApiResponse<DiseaseDTO[]>> {
    return httpClient.get<ApiResponse<DiseaseDTO[]>>('/diseases');
  },

  async getById(id: string): Promise<ApiResponse<DiseaseDTO>> {
    return httpClient.get<ApiResponse<DiseaseDTO>>(`/diseases/${id}`);
  },

  async create(data: CreateDiseaseDTO): Promise<ApiResponse<DiseaseDTO>> {
    return httpClient.post<ApiResponse<DiseaseDTO>>('/diseases', data);
  },

  async update(id: string, data: UpdateDiseaseDTO): Promise<ApiResponse<DiseaseDTO>> {
    return httpClient.patch<ApiResponse<DiseaseDTO>>(`/diseases/${id}`, data);
  },

  async delete(id: string): Promise<ApiResponse<void>> {
    return httpClient.delete<ApiResponse<void>>(`/diseases/${id}`);
  },
};
