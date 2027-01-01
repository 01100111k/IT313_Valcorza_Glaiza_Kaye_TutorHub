import { TutorSession } from '@/types/tutoring';

function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);

  return hours * 60 + minutes;
}

export function hasConflict(
  candidate: TutorSession,
  bookedSessions: TutorSession[]
): TutorSession | null {
  const candidateStart =
    timeToMinutes(candidate.start_time);

  const candidateEnd =
    timeToMinutes(candidate.end_time);

  return (
    bookedSessions.find((booked) => {
      if (
        booked.id === candidate.id ||
        booked.day !== candidate.day
      ) {
        return false;
      }

      const bookedStart =
        timeToMinutes(booked.start_time);

      const bookedEnd =
        timeToMinutes(booked.end_time);

      return (
        candidateStart < bookedEnd &&
        candidateEnd > bookedStart
      );
    }) ?? null
  );
}