import { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useAuth } from '@/context/AuthContext';
import { getAuthErrorMessage } from '@/services/authApi';

import PrimaryButton from '@/components/PrimaryButton';

export default function ProfileScreen() {
  const { session, logout } = useAuth();

  const [pending, setPending] = useState(false);

  const handleLogout = async () => {
    setPending(true);

    try {
      await logout();
    } catch (error) {
      Alert.alert(
        'Logout Failed',
        getAuthErrorMessage(error)
      );
    } finally {
      setPending(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.avatar}>
          <Ionicons
            name="person"
            size={42}
            color="#FFFFFF"
          />
        </View>

        <Text style={styles.name}>
          TutorHub Student
        </Text>

        <Text style={styles.subtitle}>
          {session?.user.email ?? 'Student Account'}
        </Text>
      </View>

      <PrimaryButton
        title="Log Out"
        loading={pending}
        onPress={handleLogout}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    padding: 16,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
  },

  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 16,
  },

  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 5,
    textAlign: 'center',
  },
});