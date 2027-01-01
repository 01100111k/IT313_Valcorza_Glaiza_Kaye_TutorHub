import { useQuery } from '@tanstack/react-query';

import { useAuth } from '@/context/AuthContext';
import { fetchBookings } from '@/services/bookingsApi';
import { Booking } from '@/types/tutoring';

const emptyBookings: Booking[] = [];

export const bookingQueryKey = (
  userId: string | undefined
) => ['bookings', userId ?? null] as const;

export function useBookings() {
  const { session } = useAuth();

  const userId = session?.user.id;

  const query = useQuery({
    queryKey: bookingQueryKey(userId),
    queryFn: fetchBookings,
    enabled: Boolean(userId),
    staleTime: 30000,
    retry: 1,
    networkMode: 'always',
  });

  return {
    bookings: query.data ?? emptyBookings,
    isLoading: Boolean(userId) && query.isPending,
    isError: query.isError,
    refreshing: query.isRefetching,
    refresh: () => {
      void query.refetch();
    },
  };
}