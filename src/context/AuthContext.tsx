import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

import { AppState } from 'react-native';
import type { Session } from '@supabase/supabase-js';

import {
  signIn,
  signUp,
  signOut,
  getCurrentSession,
  subscribeToSession,
  startAuthRefresh,
  stopAuthRefresh,
} from '@/services/authApi';

type AuthContextValue = {
  session: Session | null;
  loading: boolean;

  login: (
    email: string,
    password: string
  ) => Promise<void>;

  register: (
    email: string,
    password: string
  ) => Promise<boolean>;

  logout: () => Promise<void>;
};

const AuthContext =
  createContext<AuthContextValue | undefined>(
    undefined
  );

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [session, setSession] =
    useState<Session | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    let receivedAuthEvent = false;

    const unsubscribe = subscribeToSession(
      (nextSession) => {
        if (!active) {
          return;
        }

        receivedAuthEvent = true;
        setSession(nextSession);
        setLoading(false);
      }
    );

    getCurrentSession()
      .then((currentSession) => {
        if (active && !receivedAuthEvent) {
          setSession(currentSession);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active && !receivedAuthEvent) {
          setSession(null);
          setLoading(false);
        }
      });

    if (AppState.currentState === 'active') {
      startAuthRefresh();
    }

    const appStateSubscription =
      AppState.addEventListener('change', (state) => {
        if (state === 'active') {
          startAuthRefresh();
        } else {
          stopAuthRefresh();
        }
      });

    return () => {
      active = false;
      unsubscribe();
      appStateSubscription.remove();
      stopAuthRefresh();
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        session,
        loading,
        login: signIn,
        register: signUp,
        logout: signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      'useAuth must be used inside AuthProvider.'
    );
  }

  return context;
}