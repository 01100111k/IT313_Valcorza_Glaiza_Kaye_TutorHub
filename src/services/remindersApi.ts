import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export function reminderIdentifier(
  userId: string,
  bookingId: number
) {
  return `tutorhub:reminder:${userId}:${bookingId}`;
}

export async function isReminderScheduled(
  identifier: string
): Promise<boolean> {
  const reminders =
    await Notifications.getAllScheduledNotificationsAsync();

  return reminders.some(
    (item) => item.identifier === identifier
  );
}

export async function scheduleSessionReminder(
  identifier: string,
  subject: string,
  room: string
) {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(
      'tutorhub-reminders',
      {
        name: 'Tutoring Reminders',

        importance:
          Notifications.AndroidImportance.HIGH,
      }
    );
  }

  let permission =
    await Notifications.getPermissionsAsync();

  if (
    !permission.granted &&
    permission.ios?.status !==
      Notifications.IosAuthorizationStatus.PROVISIONAL
  ) {
    permission =
      await Notifications.requestPermissionsAsync();
  }

  const granted =
    permission.granted ||
    permission.ios?.status ===
      Notifications.IosAuthorizationStatus.PROVISIONAL;

  if (!granted) {
    return {
      scheduled: false,
      blocked: !permission.canAskAgain,
    };
  }

  await Notifications.scheduleNotificationAsync({
    identifier,

    content: {
      title: 'TutorHub Reminder',
      body: `${subject} — ${room}`,
      sound: 'default',
    },

    trigger: {
      type:
        Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,

      seconds: 5,
      repeats: false,
      channelId: 'tutorhub-reminders',
    },
  });

  return {
    scheduled: true,
    blocked: false,
  };
}

export async function cancelSessionReminder(
  identifier: string
): Promise<void> {
  await Notifications.cancelScheduledNotificationAsync(
    identifier
  );
}

export function subscribeToReminderDelivery(
  callback: (identifier: string) => void
) {
  const subscription =
    Notifications.addNotificationReceivedListener(
      (notification) => {
        callback(notification.request.identifier);
      }
    );

  return () => subscription.remove();
}