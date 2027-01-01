import {
  useState,
  useRef,
  useEffect,
} from 'react';

import { getSessions } from '@/services/sessionsApi';

export function useSessions() {
  const [sessions, setSessions] = useState(getSessions);

  const [refreshing, setRefreshing] =
    useState(false);

  const refreshTimer = useRef<
    ReturnType<typeof setTimeout> | null
  >(null);

  useEffect(() => {
    return () => {
      if (refreshTimer.current !== null) {
        clearTimeout(refreshTimer.current);
      }
    };
  }, []);

  const refresh = () => {
    if (refreshTimer.current !== null) {
      clearTimeout(refreshTimer.current);
    }

    setRefreshing(true);

    refreshTimer.current = setTimeout(() => {
      setSessions(getSessions());
      setRefreshing(false);
      refreshTimer.current = null;
    }, 400);
  };

  return {
    sessions,
    refreshing,
    refresh,
  };
}