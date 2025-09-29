export enum STATUS {
  SUBMITTED = 0,
  PENDING = 1,
  DONE = 2,
  CANCELLED = 3,
}

export interface Task {
  id: number;
  title: string;
  status: STATUS;
  progress: number;
  last_update: number;
}

