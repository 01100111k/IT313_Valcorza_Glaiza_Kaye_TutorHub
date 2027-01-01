import { supabase } from '@/services/supabase';
import type { Session } from '@supabase/supabase-js';

export async function signIn(
  email: string,
  password: string
): Promise<void> {
  const { error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error) {
    throw error;
  }
}

export async function signUp(
  email: string,
  password: string
): Promise<boolean> {
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
  });

  if (error) {
    throw error;
  }

  return Boolean(data.session);
}

export async function signOut(): Promise<void> {
  const { error } = await supabase.auth.signOut();

  if (error) {
    throw error;
  }
}

export async function getCurrentSession(): Promise<Session | null> {
  const { data, error } = await supabase.auth.getSession();

  if (error) {
    throw error;
  }

  return data.session;
}

export function subscribeToSession(
  callback: (session: Session | null) => void
) {
  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange(
    (_event, session) => {
      callback(session);
    }
  );

  return () => subscription.unsubscribe();
}

export function startAuthRefresh() {
  supabase.auth.startAutoRefresh();
}

export function stopAuthRefresh() {
  supabase.auth.stopAutoRefresh();
}

export function getAuthErrorMessage(
  error: unknown
): string {
  const message =
    error instanceof Error
      ? error.message.toLowerCase()
      : '';

  if (message.includes('invalid login credentials')) {
    return 'Incorrect email or password.';
  }

  if (message.includes('email not confirmed')) {
    return 'Please verify your email before logging in.';
  }

  if (
    message.includes('already registered') ||
    message.includes('already exists')
  ) {
    return 'An account with this email already exists.';
  }

  if (message.includes('rate limit')) {
    return 'Too many attempts. Please try again later.';
  }

  if (
    message.includes('network') ||
    message.includes('fetch')
  ) {
    return 'Please check your internet connection.';
  }

  return 'Unable to complete your request. Please try again.';
}