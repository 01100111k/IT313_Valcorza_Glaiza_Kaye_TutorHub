import { supabase } from '@/services/supabase';
import { Booking } from '@/types/tutoring';

export async function fetchBookings(): Promise<Booking[]> {
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(
      'Unable to load your bookings. Please try again.'
    );
  }

  return (data ?? []) as Booking[];
}

export async function bookSession(
  sessionId: number,
  studentId: string,
  topic: string
): Promise<void> {
  const { error } = await supabase
    .from('bookings')
    .insert({
      session_id: sessionId,
      student_id: studentId,
      topic: topic.trim(),
    });

  if (error) {
    if (error.code === '23505') {
      throw new Error(
        'You have already booked this session.'
      );
    }

    throw new Error(
      'Unable to book this session. Please try again.'
    );
  }
}

export async function cancelBooking(
  bookingId: number
): Promise<void> {
  const { error } = await supabase
    .from('bookings')
    .delete()
    .eq('id', bookingId);

  if (error) {
    throw new Error(
      'Unable to cancel your booking. Please try again.'
    );
  }
}

export async function checkInBooking(
  bookingId: number
): Promise<void> {
  const { error } = await supabase
    .from('bookings')
    .update({
      checked_in: true,
    })
    .eq('id', bookingId);

  if (error) {
    throw new Error(
      'Unable to check in. Please try again.'
    );
  }
}