import { sessions } from '@/data/session';
import { TutorSession } from '@/types/tutoring';
import { supabase } from '@/services/supabase';

export function getSessions(): TutorSession[] {
  return [...sessions];
}

export async function fetchSessions(): Promise<TutorSession[]> {
  const { data, error } = await supabase
    .from('sessions')
    .select('*')
    .order('id', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as TutorSession[];
}