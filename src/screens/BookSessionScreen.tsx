import { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  Pressable,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
  Alert,
  StyleSheet,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import FormField from '@/components/FormField';
import PrimaryButton from '@/components/PrimaryButton';

import { RootStackParamList } from '@/navigation/types';

import { useSessions } from '@/hooks/useSessions';
import { useBookings } from '@/hooks/useBookings';
import { useBookSession } from '@/hooks/useBookingMutations';

import { hasConflict } from '@/utils/hasConflict';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'BookSession'
>;

type FormErrors = {
  studentId?: string;
  topic?: string;
};

export default function BookSessionScreen({
  route,
  navigation,
}: Props) {
  const insets = useSafeAreaInsets();

  const { sessions } = useSessions();

  const bookingState = useBookings();
  const bookingMutation = useBookSession();

  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');

  const [errors, setErrors] =
    useState<FormErrors>({});

  const session = sessions.find(
    (item) => item.id === route.params.sessionId
  );

  const bookedSessions = sessions.filter(
    (item) =>
      bookingState.bookings.some(
        (booking) => booking.session_id === item.id
      )
  );

  const conflict = session
    ? hasConflict(session, bookedSessions)
    : null;

  const handleBooking = async () => {
    if (
      bookingState.isLoading ||
      bookingState.isError
    ) {
      return;
    }

    const validationErrors: FormErrors = {};

    if (!/^\d{10}$/.test(studentId)) {
      validationErrors.studentId =
        'Student ID must contain exactly 10 digits.';
    }

    if (topic.trim().length < 5) {
      validationErrors.topic =
        'Topic must contain at least 5 characters.';
    }

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!session) {
      return;
    }

    Keyboard.dismiss();

    try {
      await bookingMutation.mutateAsync({
        sessionId: session.id,
        studentId,
        topic: topic.trim(),
      });

      Alert.alert(
        'Booking Confirmed',
        'Your tutoring session has been booked successfully.',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } catch (error) {
      Alert.alert(
        'Booking Failed',
        error instanceof Error
          ? error.message
          : 'Please try again.'
      );
    }
  };

  if (!session) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorMessage}>
          Session not found.
        </Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={
        Platform.OS === 'ios'
          ? 'padding'
          : 'height'
      }
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.content,
          {
            paddingBottom: insets.bottom + 24,
          },
        ]}
      >
        <View style={styles.sessionCard}>
          <Text style={styles.smallLabel}>
            Selected Session
          </Text>

          <Text style={styles.subject}>
            {session.subject}
          </Text>

          <Text style={styles.subtitle}>
            {session.tutor}
          </Text>

          <Text style={styles.schedule}>
            {session.day} • {session.start_time} - {session.end_time}
          </Text>
        </View>

        {conflict && (
          <View style={styles.warning}>
            <Text style={styles.warningTitle}>
              Schedule Conflict
            </Text>

            <Text style={styles.warningText}>
              This session overlaps with your booking
              for {conflict.subject}.
            </Text>

            <Text style={styles.warningText}>
              {conflict.day} • {conflict.start_time} - {conflict.end_time}
            </Text>

            <Text style={styles.warningText}>
              You may still book this session.
            </Text>
          </View>
        )}

        <Text style={styles.sectionTitle}>
          Booking Information
        </Text>

        <FormField
          label="Student ID"
          placeholder="Enter your 10-digit student ID"
          keyboardType="number-pad"
          value={studentId}
          onChangeText={setStudentId}
          error={errors.studentId}
          editable={!bookingMutation.isPending}
        />

        <FormField
          label="Topic"
          placeholder="What topic do you need help with?"
          multiline
          value={topic}
          onChangeText={setTopic}
          error={errors.topic}
          editable={!bookingMutation.isPending}
        />

        {bookingState.isError && (
          <Pressable onPress={bookingState.refresh}>
            <Text style={styles.errorMessage}>
              Unable to check your bookings. Tap to retry.
            </Text>
          </Pressable>
        )}

        <PrimaryButton
          title={
            conflict
              ? 'Book Anyway'
              : 'Confirm Booking'
          }
          loading={
            bookingMutation.isPending ||
            bookingState.isLoading
          }
          disabled={bookingState.isError}
          onPress={handleBooking}
        />

        <Pressable
          disabled={bookingMutation.isPending}
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelText}>
            Cancel
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },

  content: {
    padding: 20,
    flexGrow: 1,
  },

  sessionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  smallLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 8,
  },

  subject: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0F172A',
  },

  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 5,
  },

  schedule: {
    fontSize: 13,
    color: '#2563EB',
    fontWeight: '600',
    marginTop: 12,
  },

  warning: {
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#F59E0B',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },

  warningTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#92400E',
    marginBottom: 8,
  },

  warningText: {
    fontSize: 13,
    color: '#92400E',
    lineHeight: 20,
    marginBottom: 5,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 20,
  },

  cancelButton: {
    alignItems: 'center',
    paddingVertical: 16,
    marginTop: 5,
  },

  cancelText: {
    color: '#64748B',
    fontSize: 14,
    fontWeight: '600',
  },

  errorMessage: {
    padding: 12,
    color: '#DC2626',
  },
});