import { useQuery } from '@tanstack/react-query';

import { fetchSessions } from '@/services/sessionsApi';
import { TutorSession } from '@/types/tutoring';

const emptySessions: TutorSession[] = [];

export function useSessions() {
  const query = useQuery({
    queryKey: ['sessions'],
    queryFn: fetchSessions,
    staleTime: 60000,
    retry: 1,
    networkMode: 'always',
  });

  return {
    sessions: query.data ?? emptySessions,
    isLoading: query.isPending,
    isError: query.isError,
    refreshing: query.isRefetching,
    refresh: () => {
      void query.refetch();
    },
  };
}