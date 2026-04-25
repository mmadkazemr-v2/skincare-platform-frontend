import { Disease } from '../../domain/entities/Disease';
import { GetAllDiseasesQuery } from '../queries/GetAllDiseasesQuery';
import { GetDiseaseByIdQuery } from '../queries/GetDiseaseByIdQuery';
import { CreateDiseaseCommand } from '../commands/CreateDiseaseCommand';
import { UpdateDiseaseCommand } from '../commands/UpdateDiseaseCommand';
import { DeleteDiseaseCommand } from '../commands/DeleteDiseaseCommand';
import { CreateDiseaseDTO, UpdateDiseaseDTO } from '../../api/disease.api';
import {mediator} from "@/src/core";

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
