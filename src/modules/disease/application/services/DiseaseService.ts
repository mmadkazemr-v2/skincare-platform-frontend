import { Disease } from '@/modules/disease';
import { GetAllDiseasesQuery } from '@/modules/disease/application/queries';
import { GetDiseaseByIdQuery } from '@/modules/disease/application/queries';
import { CreateDiseaseCommand } from '../commands';
import { UpdateDiseaseCommand } from '../commands';
import { DeleteDiseaseCommand } from '../commands';
import { CreateDiseaseDTO, UpdateDiseaseDTO } from '../../api/disease.api';
import {mediator} from "@/core";

export class DiseaseService {
  async getAllDiseases(): Promise<Disease[]> {
    return mediator.send(new GetAllDiseasesQuery());
  }

  async getDiseaseById(id: string): Promise<Disease> {
    return mediator.send(new GetDiseaseByIdQuery(id));
  }

  async createDisease(data: CreateDiseaseDTO): Promise<Disease> {
    return mediator.send(new CreateDiseaseCommand(data));
  }

  async updateDisease(id: string, data: UpdateDiseaseDTO): Promise<Disease> {
    return mediator.send(new UpdateDiseaseCommand(id, data));
  }

  async deleteDisease(id: string): Promise<void> {
    return mediator.send(new DeleteDiseaseCommand(id));
  }
}

export const diseaseService = new DiseaseService();
