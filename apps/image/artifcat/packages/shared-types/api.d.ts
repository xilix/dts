import type { Task } from "./db";
export interface TaskResponse {
    tasks: Task[];
    next: number;
}
export type TaskPostRequest = Omit<Task, 'id' | 'last_update'>;
export type TaskPutRequest = Omit<Task, 'id' | 'last_update' | 'status'>;
//# sourceMappingURL=api.d.ts.map