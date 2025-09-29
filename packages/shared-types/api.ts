import type { Task } from "./db";

export interface TaskResponse {
  songs: Task[];
  next: number;
}

export type TaskPostRequest = Omit<Task, 'id'>; 
