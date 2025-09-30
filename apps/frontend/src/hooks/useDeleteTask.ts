import { useMutation } from '@tanstack/react-query';
import { queryClient } from '../queryClient';

export const useDeleteTask = () => {
  const updateTask = async (id: number): Promise<void> => {
    const res = await fetch(`/api/task/${id}`, { method: 'DELETE' });
    return res.json();
  }

  const mutation = useMutation({
    mutationFn: updateTask,
    onSuccess: async () => {
      queryClient.invalidateQueries();
      queryClient.clear();
    }
  });

  return mutation.mutate;
}
