import {CreateDiseaseDTO} from "@/modules/disease/api";
import {Disease, DiseaseRepository} from "@/modules/disease";

export class CreateDiseaseCommand {
  constructor(private repository: DiseaseRepository) {}

  async execute(data: CreateDiseaseDTO): Promise<Disease> {
    const disease = Disease.create({
      id: crypto.randomUUID(),
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    return this.repository.create(disease);
  }
}
