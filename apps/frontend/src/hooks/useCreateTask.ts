import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { Task } from '@repo/shared-types/db';
import type { TaskResponse } from "@repo/shared-types/api";

export const useCreateInvoice = () => {
  const queryClient = useQueryClient();
  const createTask = async (): Promise<Task> => {
    const res = await fetch(`/api/task`, {
      method: 'PUT',
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({title: "", due_date: new Date().getTime()})
    });
    return res.json();
  }

  const mutation = useMutation({
    mutationFn: createTask,
    onSuccess: async (res: Task) => {
      await queryClient.cancelQueries({ queryKey: ['useTasks']});
      /* eslint-disable-next-line  @typescript-eslint/no-explicit-any */
      const previous: any = queryClient.getQueryData(['useTasks']);

      const next = {...previous};
      next.pages = [...next.pages] as TaskResponse[];
      next.pages[0]?.tasks.push(res);

      queryClient.invalidateQueries({ queryKey: ['useTasks']});

      queryClient.setQueryData<Task[]>(['useTasks'], next);
      return { next };
    }
  });

  return mutation.mutate;
}
