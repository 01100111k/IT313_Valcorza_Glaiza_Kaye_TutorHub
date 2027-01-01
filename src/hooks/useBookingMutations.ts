import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { useAuth } from '@/context/AuthContext';

import {
  bookSession,
  cancelBooking,
  checkInBooking,
} from '@/services/bookingsApi';

import { bookingQueryKey } from '@/hooks/useBookings';
import { reminderIdentifier, cancelSessionReminder } from '@/services/remindersApi';

type BookSessionInput = {
  sessionId: number;
  studentId: string;
  topic: string;
};

export function useBookSession() {
  const { session } = useAuth();
  const queryClient = useQueryClient();

  const userId = session?.user.id;

  return useMutation({
    mutationFn: async ({
      sessionId,
      studentId,
      topic,
    }: BookSessionInput) => {
      if (!userId) {
        throw new Error('Please log in first.');
      }

      await bookSession(
        sessionId,
        studentId,
        topic
      );
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: bookingQueryKey(userId),
      });
    },
  });
}

export function useCancelBooking() {
  const { session } = useAuth();
  const queryClient = useQueryClient();

  const userId = session?.user.id;

  return useMutation({
    mutationFn: async (bookingId: number) => {
      if (!userId) {
        throw new Error('Please log in first.');
      }

      await cancelBooking(bookingId);
      await cancelSessionReminder(reminderIdentifier(userId, bookingId)).catch(() => {});
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: bookingQueryKey(userId),
      });
    },
  });
}

export function useCheckInBooking() {
  const { session } = useAuth();
  const queryClient = useQueryClient();

  const userId = session?.user.id;

  return useMutation({
    mutationFn: async (bookingId: number) => {
      if (!userId) {
        throw new Error('Please log in first.');
      }

      await checkInBooking(bookingId);
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: bookingQueryKey(userId),
      });
    },
  });
}