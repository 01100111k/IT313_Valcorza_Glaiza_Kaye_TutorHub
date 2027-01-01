import { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  Alert,
  Linking,
  StyleSheet,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '@/navigation/types';

import { useSessions } from '@/hooks/useSessions';
import { useBookings } from '@/hooks/useBookings';
import { useSessionReminder } from '@/hooks/useSessionReminder';
import { useCheckInBooking } from '@/hooks/useBookingMutations';

import { getCurrentCoordinates } from '@/services/device';
import { distanceM } from '@/utils/distance';

import PrimaryButton from '@/components/PrimaryButton';
import StatusView from '@/components/StatusView';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'SessionDetails'
>;

export default function SessionDetailsScreen({
  route,
  navigation,
}: Props) {
  const { sessionId } = route.params;

  const sessionState = useSessions();
  const bookingState = useBookings();

  const checkInMutation = useCheckInBooking();

  const [locating, setLocating] = useState(false);

  const session = sessionState.sessions.find(
    (item) => item.id === sessionId
  );

  const booking = bookingState.bookings.find(
    (item) => item.session_id === sessionId
  );

  const reminder = useSessionReminder(booking?.id, session?.subject, session?.room);

  const handleRefresh = () => {
    sessionState.refresh();
    bookingState.refresh();
  };

  const handleCheckIn = async () => {
    if (
      !session ||
      !booking ||
      booking.checked_in ||
      locating ||
      checkInMutation.isPending
    ) {
      return;
    }

    setLocating(true);

    try {
      const result = await getCurrentCoordinates();

      if (result.type === 'denied') {
        if (result.blocked) {
          Alert.alert(
            'Location Permission Required',
            'Allow location access in your device settings.',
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
            'Location access is needed for check-in.'
          );
        }

        return;
      }

      if (result.type === 'unavailable') {
        Alert.alert(
          'Location Unavailable',
          'Please enable your device location.'
        );

        return;
      }

      const distance = distanceM(
        result.lat,
        result.lng,
        session.lat,
        session.lng
      );

      if (!Number.isFinite(distance)) {
        Alert.alert(
          'Location Error',
          'Unable to calculate your current distance.'
        );

        return;
      }

      if (distance > 200) {
        Alert.alert(
          'Check-in Refused',
          `You are approximately ${Math.ceil(distance)} meters away. You must be within 200 meters of the tutoring room.`
        );

        return;
      }

      await checkInMutation.mutateAsync(
        booking.id
      );

      Alert.alert(
        'Check-in Successful',
        'You have successfully checked in.'
      );
    } catch {
      Alert.alert(
        'Check-in Failed',
        'Check your location settings and internet connection, then try again.'
      );
    } finally {
      setLocating(false);
    }
  };

  if (sessionState.isLoading || bookingState.isLoading) {
    return (
      <StatusView
        type="loading"
        message="Loading session details..."
      />
    );
  }

  if (sessionState.isError || bookingState.isError) {
    return (
      <StatusView
        type="error"
        message="Unable to load session details."
        onRetry={handleRefresh}
      />
    );
  }

  if (!session) {
    return (
      <StatusView
        type="empty"
        message="Session not found."
      />
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.card}>
        <View
          style={[
            styles.avatar,
            {
              backgroundColor: session.color,
            },
          ]}
        >
          <Text style={styles.initial}>
            {session.subject.charAt(0)}
          </Text>
        </View>

        <Text style={styles.title}>
          {session.subject}
        </Text>

        <Text style={styles.subtitle}>
          {session.tutor}
        </Text>

        <Text style={styles.category}>
          {session.category}
        </Text>

        {booking && (
          <Text style={styles.badge}>
            {booking.checked_in
              ? 'Checked in'
              : 'Booked'}
          </Text>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          About this session
        </Text>

        <Text style={styles.description}>
          {session.description}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Session information
        </Text>

        <Text style={styles.label}>
          Schedule
        </Text>

        <Text style={styles.value}>
          {session.day} • {session.start_time} - {session.end_time}
        </Text>

        <Text style={styles.label}>
          Location
        </Text>

        <Text style={styles.value}>
          {session.room}
        </Text>

        <Text style={styles.label}>
          Available seats
        </Text>

        <Text style={styles.value}>
          {session.seats} seats
        </Text>
      </View>

      {booking ? (
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Attendance Check-in
          </Text>

          <Text style={styles.checkInText}>
            Check in when you are within 200 meters
            of the tutoring room.
          </Text>

          <PrimaryButton
            title={
              booking.checked_in
                ? 'Checked In'
                : 'Check In'
            }
            loading={
              locating ||
              checkInMutation.isPending
            }
            disabled={booking.checked_in}
            onPress={handleCheckIn}
          />

          <View style={styles.reminderSection}>
            <PrimaryButton
              title={
                reminder.scheduled
                  ? 'Cancel Reminder'
                  : 'Remind Me'
              }
              loading={reminder.pending}
              onPress={reminder.toggleReminder}
            />
          </View>
        </View>
      ) : (
        <PrimaryButton
          title="Book Session"
          onPress={() =>
            navigation.navigate('BookSession', {
              sessionId: session.id,
            })
          }
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },

  content: {
    padding: 16,
    paddingBottom: 32,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 14,
  },

  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },

  initial: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F172A',
  },

  subtitle: {
    color: '#64748B',
    fontSize: 14,
    marginTop: 6,
  },

  category: {
    color: '#2563EB',
    fontWeight: '600',
    marginTop: 10,
  },

  badge: {
    backgroundColor: '#DCFCE7',
    color: '#15803D',
    fontWeight: '600',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginTop: 10,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 12,
  },

  description: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 22,
  },

  label: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 10,
  },

  value: {
    fontSize: 15,
    color: '#0F172A',
    fontWeight: '500',
    marginTop: 4,
  },

  reminderSection: {
    marginTop: 12,
  },

  checkInText: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 21,
    marginBottom: 16,
  },
});