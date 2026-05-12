export type DiseaseSeverity = 'mild' | 'moderate' | 'severe';

export interface DiseaseTreatment {
  type: string;
  items: string[];
}

export interface DiseaseStatistics {
  prevalence: string;
  ageRange: string;
  gender: string;
  chronic: string;
}

export interface DiseaseProps {
  id: string;
  name: string;
  nameEn: string;
  category: string;
  prevalence: string;
  description: string;
  symptoms: string[];
  causes?: string[];
  treatments?: DiseaseTreatment[];
  prevention?: string[];
  statistics?: DiseaseStatistics;
  severity: DiseaseSeverity;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export class Disease {
  private constructor(private props: DiseaseProps) {}

  static create(props: DiseaseProps): Disease {
    return new Disease(props);
  }

  get id(): string {
    return this.props.id;
  }

  get name(): string {
    return this.props.name;
  }

  get nameEn(): string {
    return this.props.nameEn;
  }

  get category(): string {
    return this.props.category;
  }

  get prevalence(): string {
    return this.props.prevalence;
  }

  get description(): string {
    return this.props.description;
  }

  get symptoms(): string[] {
    return [...this.props.symptoms];
  }

  get causes(): string[] {
    return [...(this.props.causes ?? [])];
  }

  get treatments(): DiseaseTreatment[] {
    return [...(this.props.treatments ?? [])];
  }

  get prevention(): string[] {
    return [...(this.props.prevention ?? [])];
  }

  get statistics(): DiseaseStatistics | undefined {
    return this.props.statistics;
  }

  get severity(): DiseaseSeverity {
    return this.props.severity;
  }

  get imageUrl(): string | undefined {
    return this.props.imageUrl;
  }

  get createdAt(): string {
    return this.props.createdAt;
  }

  get updatedAt(): string {
    return this.props.updatedAt;
  }

  isSevere(): boolean {
    return this.props.severity === 'severe';
  }

  hasSymptom(symptom: string): boolean {
    return this.props.symptoms.includes(symptom);
  }

  toJSON(): DiseaseProps {
    return { ...this.props };
  }
}
