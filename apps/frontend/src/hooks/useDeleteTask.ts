import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { Task } from '@repo/shared-types/db';
import type { TaskResponse } from "@repo/shared-types/api";

export const useDeleteTask = () => {
  const queryClient = useQueryClient();
  const updateTask = async (id: number): Promise<void> => {
    const res = await fetch(`/api/task/${id}`, { method: 'DELETE' });
    return res.json();
  }

  const mutation = useMutation({
    mutationFn: updateTask,
    onSuccess: async (res: number) => {
      await queryClient.cancelQueries({ queryKey: ['useTasks']});
      const previous: any = queryClient.getQueryData(['useTasks']);

      const next = {...previous};
      next.pages = [...next.pages] as TaskResponse[];

      next.pages.forEach((page: TaskResponse) => {
        const foundIndex = page.tasks.indexOf((task: Task) => task.id !== res);
        if (foundIndex !== -1) {
          page.tasks.splice(foundIndex, 1);
        }
      });

      queryClient.invalidateQueries({ queryKey: ['useTasks']});

      queryClient.setQueryData<Task[]>(['useTasks'], next);
      return { next };
    }
  });

  return mutation.mutate;
}
