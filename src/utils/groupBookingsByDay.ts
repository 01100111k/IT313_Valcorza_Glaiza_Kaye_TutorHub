import {
  Booking,
  TutorSession,
  Day,
} from '@/types/tutoring';

export type BookingItem = {
  booking: Booking;
  session: TutorSession | null;
};

export type BookingSection = {
  title: string;
  data: BookingItem[];
};

const weekdays: {
  day: Day;
  title: string;
}[] = [
  { day: 'Mon', title: 'Monday' },
  { day: 'Tue', title: 'Tuesday' },
  { day: 'Wed', title: 'Wednesday' },
  { day: 'Thu', title: 'Thursday' },
  { day: 'Fri', title: 'Friday' },
  { day: 'Sat', title: 'Saturday' },
];

export function groupBookingsByDay(
  bookings: Booking[],
  sessions: TutorSession[]
): BookingSection[] {
  const items: BookingItem[] = bookings.map(
    (booking) => ({
      booking,
      session:
        sessions.find(
          (item) => item.id === booking.session_id
        ) ?? null,
    })
  );

  const sections: BookingSection[] = weekdays
    .map(({ day, title }) => ({
      title,

      data: items
        .filter((item) => item.session?.day === day)
        .sort((a, b) =>
          (a.session?.start_time ?? '').localeCompare(
            b.session?.start_time ?? ''
          )
        ),
    }))
    .filter((section) => section.data.length > 0);

  const otherBookings = items.filter(
    (item) =>
      !weekdays.some(
        ({ day }) => item.session?.day === day
      )
  );

  if (otherBookings.length > 0) {
    sections.push({
      title: 'Other Bookings',
      data: otherBookings,
    });
  }

  return sections;
}