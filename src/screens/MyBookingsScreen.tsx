import {
  View,
  Text,
  SectionList,
  Pressable,
  Alert,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import StatusView from '@/components/StatusView';

import { useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import { useCancelBooking } from '@/hooks/useBookingMutations';

import {
  groupBookingsByDay,
  BookingItem,
  BookingSection,
} from '@/utils/groupBookingsByDay';

type Props = {
  onSelectSession: (sessionId: number) => void;
};

export default function MyBookingsScreen({
  onSelectSession,
}: Props) {
  const bookingState = useBookings();
  const sessionState = useSessions();

  const cancelMutation = useCancelBooking();

  const sections = groupBookingsByDay(
    bookingState.bookings,
    sessionState.sessions
  );

  const handleRefresh = () => {
    bookingState.refresh();
    sessionState.refresh();
  };

  const handleCancel = (bookingId: number) => {
    Alert.alert(
      'Cancel Booking',
      'Are you sure you want to cancel this session?',
      [
        {
          text: 'Keep Booking',
          style: 'cancel',
        },
        {
          text: 'Cancel Booking',
          style: 'destructive',
          onPress: async () => {
            try {
              await cancelMutation.mutateAsync(
                bookingId
              );
            } catch (error) {
              Alert.alert(
                'Cancellation Failed',
                error instanceof Error
                  ? error.message
                  : 'Please try again.'
              );
            }
          },
        },
      ]
    );
  };

  if (
    bookingState.isLoading ||
    sessionState.isLoading
  ) {
    return (
      <StatusView
        type="loading"
        message="Loading your bookings..."
      />
    );
  }

  if (
    bookingState.isError ||
    sessionState.isError
  ) {
    return (
      <StatusView
        type="error"
        message="Unable to load your bookings."
        onRetry={handleRefresh}
      />
    );
  }

  return (
    <View style={styles.container}>
      <SectionList<BookingItem, BookingSection>
        sections={sections}

        keyExtractor={(item) =>
          item.booking.id.toString()
        }

        refreshing={
          bookingState.refreshing ||
          sessionState.refreshing
        }

        onRefresh={handleRefresh}

        stickySectionHeadersEnabled={false}

        contentContainerStyle={styles.content}

        ListHeaderComponent={
          <Text style={styles.count}>
            {bookingState.bookings.length} booked sessions
          </Text>
        }

        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons
              name="bookmark-outline"
              size={64}
              color="#94A3B8"
            />

            <Text style={styles.emptyTitle}>
              No bookings yet
            </Text>

            <Text style={styles.emptyText}>
              Your booked tutoring sessions will appear here.
            </Text>
          </View>
        }

        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Ionicons
              name="calendar-outline"
              size={18}
              color="#0F172A"
            />

            <Text style={styles.sectionTitle}>
              {section.title}
            </Text>

            <Text style={styles.sectionCount}>
              {section.data.length}
            </Text>
          </View>
        )}

        renderItem={({ item }) => {
          const { booking, session } = item;

          const isCancelling =
            cancelMutation.isPending &&
            cancelMutation.variables === booking.id;

          return (
            <View style={styles.card}>
              <Pressable
                onPress={() =>
                  onSelectSession(
                    booking.session_id
                  )
                }
              >
                <View style={styles.cardHeader}>
                  <Text style={styles.subject}>
                    {session?.subject ??
                      'Tutoring Session'}
                  </Text>

                  <Text style={styles.badge}>
                    {booking.checked_in
                      ? 'Checked in'
                      : 'Booked'}
                  </Text>
                </View>

                <Text style={styles.schedule}>
                  {session
                    ? `${session.start_time} - ${session.end_time}`
                    : 'Schedule unavailable'}
                </Text>

                <Text style={styles.room}>
                  {session?.room}
                </Text>

                <Text style={styles.topic}>
                  Topic: {booking.topic}
                </Text>
              </Pressable>

              <Pressable
                style={[
                  styles.cancelButton,
                  cancelMutation.isPending &&
                    styles.disabled,
                ]}

                disabled={cancelMutation.isPending}

                onPress={() =>
                  handleCancel(booking.id)
                }
              >
                <Text style={styles.cancelText}>
                  {isCancelling
                    ? 'Cancelling...'
                    : 'Cancel Booking'}
                </Text>
              </Pressable>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },

  content: {
    padding: 16,
    flexGrow: 1,
  },

  count: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 12,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
    marginBottom: 12,
  },

  sectionTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0F172A',
  },

  sectionCount: {
    backgroundColor: '#E2E8F0',
    color: '#334155',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    fontSize: 12,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  subject: {
    flex: 1,
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0F172A',
  },

  badge: {
    backgroundColor: '#DCFCE7',
    color: '#15803D',
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },

  schedule: {
    fontSize: 13,
    color: '#334155',
    marginTop: 12,
  },

  room: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 5,
  },

  topic: {
    fontSize: 14,
    color: '#0F172A',
    marginTop: 12,
  },

  cancelButton: {
    backgroundColor: '#FEE2E2',
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
    marginTop: 16,
  },

  cancelText: {
    color: '#DC2626',
    fontWeight: '600',
  },

  disabled: {
    opacity: 0.5,
  },

  empty: {
    alignItems: 'center',
    paddingVertical: 70,
  },

  emptyTitle: {
    fontSize: 20,
    color: '#0F172A',
    fontWeight: 'bold',
    marginTop: 16,
  },

  emptyText: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
  },
});