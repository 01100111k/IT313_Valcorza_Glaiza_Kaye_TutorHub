import { useState } from 'react';

import {
  View,
  Text,
  Image,
  Pressable,
  ScrollView,
  Alert,
  Linking,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useAuth } from '@/context/AuthContext';
import { getAuthErrorMessage } from '@/services/authApi';

import { useProfileStore } from '@/store/useProfileStore';

import {
  chooseProfilePhoto,
  takeProfilePhoto,
} from '@/services/device';

import PrimaryButton from '@/components/PrimaryButton';

export default function ProfileScreen() {
  const { session, logout } = useAuth();

  const userId = session?.user.id;

  const photoUri = useProfileStore(
    (state) =>
      userId ? state.photos[userId] : undefined
  );

  const setPhoto = useProfileStore(
    (state) => state.setPhoto
  );

  const removePhoto = useProfileStore(
    (state) => state.removePhoto
  );

  const [pending, setPending] = useState<
    'library' | 'camera' | 'logout' | null
  >(null);

  const handlePhoto = async (
    source: 'library' | 'camera'
  ) => {
    if (!userId) {
      return;
    }

    setPending(source);

    try {
      const result =
        source === 'library'
          ? await chooseProfilePhoto()
          : await takeProfilePhoto();

      if (result.type === 'selected') {
        setPhoto(userId, result.uri);
      }

      if (result.type === 'denied') {
        if (result.blocked) {
          Alert.alert(
            'Camera Permission Required',
            'Allow camera access in your device settings.',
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
            'Camera access is needed to take a profile photo.'
          );
        }
      }
    } catch {
      Alert.alert(
        'Photo Error',
        'Unable to select a photo. Please try again.'
      );
    } finally {
      setPending(null);
    }
  };

  const handleRemovePhoto = () => {
    if (userId) {
      removePhoto(userId);
    }
  };

  const handleLogout = async () => {
    setPending('logout');

    try {
      await logout();
    } catch (error) {
      Alert.alert(
        'Logout Failed',
        getAuthErrorMessage(error)
      );
    } finally {
      setPending(null);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.card}>
        {photoUri ? (
          <Image
            source={{ uri: photoUri }}
            style={styles.photo}
            onError={handleRemovePhoto}
          />
        ) : (
          <View style={styles.avatar}>
            <Ionicons
              name="person"
              size={50}
              color="#FFFFFF"
            />
          </View>
        )}

        <Text style={styles.name}>
          TutorHub Student
        </Text>

        <Text style={styles.subtitle}>
          {session?.user.email ?? 'Student Account'}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Profile Photo
        </Text>

        <Pressable
          style={styles.action}
          disabled={pending !== null}
          onPress={() => handlePhoto('library')}
        >
          <Ionicons
            name="images-outline"
            size={22}
            color="#0F172A"
          />

          <Text style={styles.actionText}>
            Choose Photo
          </Text>
        </Pressable>

        <Pressable
          style={styles.action}
          disabled={pending !== null}
          onPress={() => handlePhoto('camera')}
        >
          <Ionicons
            name="camera-outline"
            size={22}
            color="#0F172A"
          />

          <Text style={styles.actionText}>
            Take Photo
          </Text>
        </Pressable>

        {photoUri && (
          <Pressable
            style={styles.action}
            disabled={pending !== null}
            onPress={handleRemovePhoto}
          >
            <Ionicons
              name="trash-outline"
              size={22}
              color="#DC2626"
            />

            <Text style={styles.removeText}>
              Remove Photo
            </Text>
          </Pressable>
        )}
      </View>

      <PrimaryButton
        title="Log Out"
        loading={pending === 'logout'}
        disabled={pending !== null}
        onPress={handleLogout}
      />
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
    paddingBottom: 24,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },

  photo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignSelf: 'center',
  },

  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 16,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 5,
    textAlign: 'center',
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 14,
  },

  action: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    gap: 12,
  },

  actionText: {
    fontSize: 14,
    color: '#0F172A',
    fontWeight: '500',
  },

  removeText: {
    fontSize: 14,
    color: '#DC2626',
    fontWeight: '500',
  },
});