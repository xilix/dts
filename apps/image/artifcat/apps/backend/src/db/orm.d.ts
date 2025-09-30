import { Task } from '../../../../packages/shared-types/db';
import { TaskPostRequest } from '../../../../packages/shared-types/api';
export declare const DEFAULT_PAGE = 10;
export declare const listTasks: (page?: number, pageSize?: number) => Promise<Task[]>;
export declare const createTask: (task: TaskPostRequest) => Promise<Task | null>;
export declare const updateTask: (id: number, task: TaskPostRequest) => Promise<Task | null>;
export declare const deleteTask: (id: number) => Promise<Task | null>;
//# sourceMappingURL=orm.d.ts.map