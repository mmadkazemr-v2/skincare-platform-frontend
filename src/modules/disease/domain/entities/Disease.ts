export interface DiseaseProps {
  id: string;
  name: string;
  description: string;
  symptoms: string[];
  severity: 'mild' | 'moderate' | 'severe';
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

  get description(): string {
    return this.props.description;
  }

  get symptoms(): string[] {
    return [...this.props.symptoms];
  }

  get severity(): 'mild' | 'moderate' | 'severe' {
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
