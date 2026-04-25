export type Result<T, E = Error> = 
  | { success: true; value: T }
  | { success: false; error: E };

export type AsyncResult<T, E = Error> = Promise<Result<T, E>>;

export interface Entity {
  id: string;
}

export interface AggregateRoot extends Entity {
  version: number;
}

export interface ValueObject {
  equals(other: ValueObject): boolean;
}

export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
export type Maybe<T> = T | null | undefined;
