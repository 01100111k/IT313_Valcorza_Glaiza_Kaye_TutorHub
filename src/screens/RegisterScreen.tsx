import { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Alert,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

import FormField from '@/components/FormField';
import PrimaryButton from '@/components/PrimaryButton';

import { useAuth } from '@/context/AuthContext';
import { getAuthErrorMessage } from '@/services/authApi';
import { AuthStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<
  AuthStackParamList,
  'Register'
>;

type FormErrors = {
  email?: string;
  password?: string;
  confirm?: string;
};

export default function RegisterScreen({
  navigation,
}: Props) {
  const { register } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);

  const handleRegister = async () => {
    const validationErrors: FormErrors = {};

    setError('');

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email.trim()
      )
    ) {
      validationErrors.email =
        'Enter a valid email address.';
    }

    if (password.length < 6) {
      validationErrors.password =
        'Password must contain at least 6 characters.';
    }

    if (!confirm || password !== confirm) {
      validationErrors.confirm =
        'Passwords do not match.';
    }

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setPending(true);

    try {
      const signedIn = await register(email, password);

      if (!signedIn) {
        Alert.alert(
          'Check your email',
          'Verify your email address before logging in.',
          [
            {
              text: 'OK',
              onPress: () => navigation.goBack(),
            },
          ]
        );
      }
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setPending(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={
        Platform.OS === 'ios' ? 'padding' : 'height'
      }
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
      >
        <View style={styles.heading}>
          <Text style={styles.title}>
            Create Account
          </Text>

          <Text style={styles.subtitle}>
            Register to book tutoring sessions.
          </Text>
        </View>

        <FormField
          label="Email"
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          error={errors.email}
          editable={!pending}
        />

        <FormField
          label="Password"
          placeholder="Create a password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          error={errors.password}
          editable={!pending}
        />

        <FormField
          label="Confirm Password"
          placeholder="Confirm your password"
          value={confirm}
          onChangeText={setConfirm}
          secureTextEntry
          error={errors.confirm}
          editable={!pending}
        />

        {error ? (
          <Text style={styles.error}>{error}</Text>
        ) : null}

        <PrimaryButton
          title="Register"
          loading={pending}
          onPress={handleRegister}
        />

        <Pressable
          disabled={pending}
          style={styles.linkContainer}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.link}>
            Already have an account? Log In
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
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },

  heading: {
    marginBottom: 28,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0F172A',
  },

  subtitle: {
    color: '#64748B',
    fontSize: 14,
    marginTop: 8,
  },

  error: {
    color: '#DC2626',
    fontSize: 13,
    marginBottom: 16,
  },

  linkContainer: {
    paddingVertical: 20,
    alignItems: 'center',
  },

  link: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2563EB',
  },
});