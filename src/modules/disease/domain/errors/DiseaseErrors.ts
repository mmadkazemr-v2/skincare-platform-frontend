export class DiseaseDomainError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "DiseaseDomainError";
    }
}

export class DiseaseNotFoundError extends DiseaseDomainError {
    constructor(id: string) {
        super(`Disease with id "${id}" was not found.`);
        this.name = "DiseaseNotFoundError";
    }
}

export class InvalidDiseaseNameError extends DiseaseDomainError {
    constructor() {
        super("Disease name must not be empty.");
        this.name = "InvalidDiseaseNameError";
    }
}

export class InvalidDiseaseCategoryError extends DiseaseDomainError {
    constructor() {
        super("Disease category must not be empty.");
        this.name = "InvalidDiseaseCategoryError";
    }
}

export class InvalidTreatmentDurationError extends DiseaseDomainError {
    constructor(value: number) {
        super(`Treatment duration must be a positive integer. Received: ${value}`);
        this.name = "InvalidTreatmentDurationError";
    }
}
