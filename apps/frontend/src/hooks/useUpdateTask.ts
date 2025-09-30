import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { Task } from '@repo/shared-types/db';
import type { TaskResponse } from "@repo/shared-types/api";

interface UpdateTaskDto {
  id: number;
  title: string;
  dueDate: string;
  status: number;
}
export const useUpdateTask = () => {
  const queryClient = useQueryClient();
  const updateTask = async (taskDto: UpdateTaskDto): Promise<Task> => {
    const res = await fetch(`/api/task/${taskDto.id}`, {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: taskDto.title,
        status: taskDto.status,
        due_date: new Date(taskDto.dueDate).getTime()
      })
    });
    return res.json();
  }

  const mutation = useMutation({
    mutationFn: updateTask,
    onSuccess: async (res: Task) => {
      await queryClient.cancelQueries({ queryKey: ['useTasks']});
      /* eslint-disable-next-line  @typescript-eslint/no-explicit-any */
      const previous: any = queryClient.getQueryData(['useTasks']);

      const next = {...previous};
      next.pages = [...next.pages] as TaskResponse[];

      next.pages.forEach((page: TaskResponse) => {
        page.tasks.forEach((task: Task) => {
          if (task.id === res.id) {
            /* eslint-disable-next-line  no-self-assign */
            task.title = task.title;
            /* eslint-disable-next-line  no-self-assign */
            task.due_date = task.due_date;
            /* eslint-disable-next-line  no-self-assign */
            task.status = task.status;
          }
        })
      });

      queryClient.invalidateQueries({ queryKey: ['useTasks']});

      queryClient.setQueryData<Task[]>(['useTasks'], next);
      return { next };
    }
  });

  return mutation.mutate;
}
