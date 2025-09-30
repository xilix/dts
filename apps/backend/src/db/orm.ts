import { db } from './init'
import { Task } from '../../../../packages/shared-types/db';
import { TaskPostRequest } from '../../../../packages/shared-types/api';
import { logger } from '../logger';
import util from 'util';


// ************************************************************************** //
// This is some sort of ORM o db wrapper interaction with the DB will be done
// using this interface in order to issolate de DB implementation
// althought not a ORM but a simplistic function library, conceptually and
// in what it really matters does the same function
// ************************************************************************** //

export const DEFAULT_PAGE = 10;

export const listTasks = async (page: number = 0, pageSize: number = DEFAULT_PAGE) => {
  try {

    const all = util.promisify<string, Task[]>(db.all<Task[]>);
    const tasks: Task[] = await all.bind(db)(`SELECT * FROM Tasks LIMIT ${pageSize} OFFSET ${page}`);

    return tasks;

  } catch (err) {
    logger.error('listTasks ' + err!.toString());
    return [];
  }
}

export const createTask = (task: TaskPostRequest) => {
  // to return the last ID we cannot promisify because the library API
  return new Promise<Task | null>((resolve) => {
    try {
      const last_update = new Date().getTime();
      db.run(
        `INSERT INTO Tasks (title, status, due_date, last_update)
        VALUES ('${task.title}', 0, ${task.due_date}, ${last_update})`,
        function (err) {
          if (err) {
            logger.error(err);
            resolve(null);
            return;
          }

          /* eslint-disable-next-line  @typescript-eslint/no-explicit-any */
          const id = (this as any)?.lastID;
          logger.info(`inserted ${id}`);
          resolve({
            ...task,
            id,
            status: 0,
            last_update
          });
        }
      );
    } catch (err) {
      logger.error('createTask ' + err!.toString());
      resolve(null);
    }
  });
}

export const updateTask = async (id: number, task: TaskPostRequest) => {
  // to return the last ID we cannot promisify because the library API
  return new Promise<Task | null>((resolve) => {
    try {
      const last_update = new Date().getTime();
      db.run(
        `UPDATE Tasks
         SET title = "${task.title}", status = ${task.status}, due_date = ${task.due_date}, last_update = ${new Date().getTime()}
         WHERE id == ${id};`,
        function (err) {
          if (err) {
            logger.error(err);
            resolve(null);
            return;
          }

          /* eslint-disable-next-line  @typescript-eslint/no-explicit-any */
          const id = (this as any)?.lastID;
          logger.info(`updated ${id}`);
          resolve({
            ...task,
            id,
            last_update
          });
        }
      );
    } catch (err) {
      logger.error('updateTask ' + err!.toString());
      resolve(null);
    }
  });
}

export const deleteTask = async (id: number) => {
  // to return the last ID we cannot promisify because the library API
  return new Promise<Task | null>((resolve) => {
    try {
      db.run(
        `DELETE FROM Tasks WHERE id == ${id};`,
        function (err) {
          if (err) {
            logger.error(err);
            resolve(null);
            return;
          }

          /* eslint-disable-next-line  @typescript-eslint/no-explicit-any */
          const id = (this as any)?.lastID;
          logger.info(`deleted ${id}`);
          resolve(id);
        }
      );
    } catch (err) {
      logger.error('deleteTask ' + err!.toString());
      resolve(null);
    }
  });
}

