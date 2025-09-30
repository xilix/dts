import express from "express";
import { listTasks, createTask, updateTask, deleteTask, DEFAULT_PAGE } from "./db";

const router = express.Router();

const toNumber = (param?: string) => {
  const num = param === undefined ? 0 : parseInt(param);
  return isNaN(num) ? 0 : num;
}

router.get('/task', async (req, res) => {
  let page = toNumber(req.query?.page as string);

  const tasks = await listTasks(page);

  if (tasks.length < DEFAULT_PAGE) {
    page = 0
  } else {
    page += 1;
  }

  res.status(200);
  res.send({tasks, next: page});
});

router.post('/task/:taskid', async (req, res) => {
  const taskId = toNumber(req.params.taskid);
  
  const newTask = await updateTask(taskId, req.body);

  if (!newTask) {
    res.status(400);
    res.send(null);
    return;
  }

  res.status(204);
  res.send(newTask);
});

router.put('/task', async (req, res) => {
  const newTask = await createTask(req.body);

  if (!newTask) {
    res.status(400);
    res.send(null);
    return;
  }

  res.status(201);
  res.send(newTask);
});

router.delete('/task/:taskid', async (req, res) => {
  const taskId = toNumber(req.params.taskid);
  const deletedId = await deleteTask(taskId);

  if (deletedId === null) {
    res.status(400);
    res.send(null);
    return;
  }

  res.status(204);
  res.send(deletedId);
});

export const apiRouter = router;
