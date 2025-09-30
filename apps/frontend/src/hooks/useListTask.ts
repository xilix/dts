import { useInfiniteQuery } from '@tanstack/react-query';
import type { TaskResponse } from "@repo/shared-types/api";

export const useTasks = () => {
  const tasks = useInfiniteQuery<TaskResponse>({
    queryKey: ['useTasks'],
    queryFn: async ({ pageParam }) => {
      try {
        const response = await fetch(`/api/task?page=${pageParam}`)
        return await response.json() as TaskResponse
      } catch (e) {
        console.error(e);
        return {next: 0, tasks: []};
      }
    },
    staleTime: Infinity,
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.next ?? undefined,
  });

  return {
    ...tasks,
    /* eslint-disable-next-line  @typescript-eslint/no-explicit-any */
    tasks: (tasks.data as any)?.pages.reduce((acc: any, page: any) => acc.concat(page.tasks), []) as any || []
  };
}
