import { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

import FormField from '@/components/FormField';
import PrimaryButton from '@/components/PrimaryButton';

import { useAuth } from '@/context/AuthContext';
import { getAuthErrorMessage } from '@/services/authApi';
import { AuthStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<
  AuthStackParamList,
  'Login'
>;

export default function LoginScreen({
  navigation,
}: Props) {
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);

  const handleLogin = async () => {
    setError('');

    const validEmail =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email.trim()
      );

    const validPassword = password.length >= 6;

    setEmailError(
      validEmail ? '' : 'Enter a valid email address.'
    );

    setPasswordError(
      validPassword
        ? ''
        : 'Password must contain at least 6 characters.'
    );

    if (!validEmail || !validPassword) {
      return;
    }

    setPending(true);

    try {
      await login(email, password);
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
          <Text style={styles.brand}>TutorHub</Text>

          <Text style={styles.title}>
            Welcome Back
          </Text>

          <Text style={styles.subtitle}>
            Sign in to your student account.
          </Text>
        </View>

        <FormField
          label="Email"
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          error={emailError}
          editable={!pending}
        />

        <FormField
          label="Password"
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          error={passwordError}
          editable={!pending}
        />

        {error ? (
          <Text style={styles.error}>{error}</Text>
        ) : null}

        <PrimaryButton
          title="Log In"
          loading={pending}
          onPress={handleLogin}
        />

        <Pressable
          disabled={pending}
          style={styles.linkContainer}
          onPress={() => navigation.navigate('Register')}
        >
          <Text style={styles.link}>
            Don't have an account? Register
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
    marginBottom: 32,
  },

  brand: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 20,
  },

  title: {
    fontSize: 24,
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
    marginBottom: 16,
    fontSize: 13,
  },

  linkContainer: {
    paddingVertical: 20,
    alignItems: 'center',
  },

  link: {
    fontSize: 14,
    color: '#2563EB',
    fontWeight: '600',
  },
});