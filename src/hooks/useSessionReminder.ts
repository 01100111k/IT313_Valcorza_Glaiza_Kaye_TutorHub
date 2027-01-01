import { useState, useEffect } from 'react';

import {
  Alert,
  Linking,
  AppState,
} from 'react-native';

import { useAuth } from '@/context/AuthContext';

import {
  reminderIdentifier,
  isReminderScheduled,
  scheduleSessionReminder,
  cancelSessionReminder,
  subscribeToReminderDelivery,
} from '@/services/remindersApi';

export function useSessionReminder(
  bookingId?: number,
  subject?: string,
  room?: string
) {
  const { session } = useAuth();

  const userId = session?.user.id;

  const identifier =
    userId && bookingId !== undefined
      ? reminderIdentifier(userId, bookingId)
      : null;

  const [scheduled, setScheduled] =
    useState(false);

  const [pending, setPending] =
    useState(false);

  useEffect(() => {
    if (!identifier) {
      setScheduled(false);
      return;
    }

    let active = true;

    const sync = () => {
      isReminderScheduled(identifier)
        .then((result) => {
          if (active) {
            setScheduled(result);
          }
        })
        .catch(() => {});
    };

    sync();

    const unsubscribe =
      subscribeToReminderDelivery((receivedId) => {
        if (
          active &&
          receivedId === identifier
        ) {
          setScheduled(false);
        }
      });

    const appStateSubscription =
      AppState.addEventListener('change', (state) => {
        if (state === 'active') {
          sync();
        }
      });

    return () => {
      active = false;
      unsubscribe();
      appStateSubscription.remove();
    };
  }, [identifier]);

  const toggleReminder = async () => {
    if (!identifier || !subject || !room || pending) {
      return;
    }

    setPending(true);

    try {
      const existing =
        await isReminderScheduled(identifier);

      if (existing) {
        await cancelSessionReminder(identifier);

        setScheduled(false);

        Alert.alert(
          'Reminder Cancelled',
          'Your session reminder has been cancelled.'
        );

        return;
      }

      const result = await scheduleSessionReminder(
        identifier,
        subject,
        room
      );

      if (!result.scheduled) {
        if (result.blocked) {
          Alert.alert(
            'Notifications Disabled',
            'Enable notifications in your device settings.',
            [
              {
                text: 'Cancel',
                style: 'cancel',
              },
              {
                text: 'Open Settings',
                onPress: () => {
                  Linking.openSettings().catch(() => {
                    Alert.alert(
                      'Unable to open settings'
                    );
                  });
                },
              },
            ]
          );
        } else {
          Alert.alert(
            'Permission Denied',
            'Notification permission is required.'
          );
        }

        return;
      }

      setScheduled(true);

      Alert.alert(
        'Reminder Set',
        'Expect a test reminder in about 5 seconds.'
      );
    } catch {
      Alert.alert(
        'Reminder Error',
        'Unable to update your reminder.'
      );
    } finally {
      setPending(false);
    }
  };

  return {
    scheduled,
    pending,
    toggleReminder,
  };
}