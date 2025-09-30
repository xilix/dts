import "./style.css";
import { useState, useEffect, Suspense  } from "react";
import { Status } from "@repo/components/Status";
import { ListTable } from "@repo/components/Table";
import { Input } from "@repo/components/Input";
import { useTasks } from "./hooks/useListTask";
import type { Task } from "@repo/shared-types/db";
import { STATUS } from '@repo/shared-types/db';
import { useCreateInvoice } from "./hooks/useCreateTask";
import { useUpdateTask } from "./hooks/useUpdateTask";
import { useDeleteTask } from "./hooks/useDeleteTask";

interface RowProps {
  task: Task;
}
const Row = ({task}: RowProps) => {
  const [ title, setTitle ] = useState(task.title || '');
  useEffect(() => {
    setTitle(task?.title || '');
  }, [task?.title]);

  const [ dueDate, setDueDate ] = useState(new Date(task?.due_date || '').toISOString());
  useEffect(() => {
    setDueDate(new Date(task?.due_date || '').toISOString());
  }, [task?.due_date]);

  const [ status, setStatus ] = useState(task.status);
  useEffect(() => {
    setStatus(task.status);
  }, [task?.status]);
  const handeChangeStatus = async (st: STATUS) => {
    setStatus(st);
    updateTask({id: task.id, title, dueDate, status: st})
  }

  const updateTask = useUpdateTask();
  const persist = () => updateTask({id: task.id, title, dueDate, status});

  const deleteTask = useDeleteTask();

  return (
    <tr>
      <td data-content="Title">
        <Suspense fallback={title}>
          <Input value={title} onChange={setTitle} onPersist={persist} />
        </Suspense>
      </td>
      <td data-content="Status">
        <Suspense fallback={null}>
          <Status status={status} onChangeStatus={handeChangeStatus} />
        </Suspense>
      </td>
      <td className='time' data-content="Due Date">
        <Suspense fallback={dueDate}>
          <Input value={dueDate} onChange={setDueDate} onPersist={persist} />
        </Suspense>
      </td>
      <td className='actions' data-content=""><a href="#" onClick={() => deleteTask(task.id)}>🗑️</a></td>
    </tr>
  );
};

export const App = () => {
  // const {data, fetchNextPage } = useTasks();
  const { tasks } = useTasks();
  const addTask = useCreateInvoice();

  return (
    <div>
      <ListTable>
        <thead>
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th className='time'>Due Date</th>
            <th className='actions'></th>
          </tr>
        </thead>
        <tbody>
          {tasks?.map((task: Task) => task && (<Row key={task.id} task={task} />) || null)}
          <tr><td colSpan={4} className="msg"><a href="#" onClick={() => addTask()}>add task</a></td></tr>
        </tbody>
      </ListTable>
    </div>
  )
};


