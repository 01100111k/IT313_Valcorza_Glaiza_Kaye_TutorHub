import { useState } from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
  Alert,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { RootStackParamList } from '@/navigation/types';
import { useSessions } from '@/hooks/useSessions';
import FormField from '@/components/FormField';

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

  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});

  const { sessions } = useSessions();

  const session = sessions.find(
    (item) => item.id === route.params.sessionId
  );

  const handleBooking = () => {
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
      Alert.alert('Error', 'Session not found.');
      return;
    }

    Keyboard.dismiss();

    Alert.alert(
      'Form Validated',
      `Your booking form for ${session.subject} is valid.`,
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]
    );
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

        <Text style={styles.sectionTitle}>
          Booking Information
        </Text>

        <FormField
          label="Student ID"
          placeholder="Enter your 10-digit student ID"
          keyboardType="number-pad"
          value={studentId}
          onChangeText={(value) => {
            setStudentId(value);

            setErrors((previous) => ({
              ...previous,
              studentId: undefined,
            }));
          }}
          error={errors.studentId}
        />

        <FormField
          label="Topic"
          placeholder="What topic do you need help with?"
          multiline
          value={topic}
          onChangeText={(value) => {
            setTopic(value);

            setErrors((previous) => ({
              ...previous,
              topic: undefined,
            }));
          }}
          error={errors.topic}
        />

        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.pressed,
          ]}
          onPress={handleBooking}
        >
          <Text style={styles.buttonText}>
            Confirm Booking
          </Text>
        </Pressable>

        <Pressable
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

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 20,
  },

  button: {
    backgroundColor: '#0F172A',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },

  pressed: {
    opacity: 0.8,
  },

  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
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
    padding: 24,
    color: '#DC2626',
  },
});