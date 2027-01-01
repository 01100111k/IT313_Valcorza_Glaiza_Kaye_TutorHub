import { sessions } from '@/data/session';
import { TutorSession } from '@/types/tutoring';

export function getSessions(): TutorSession[] {
  return [...sessions];
}