import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '@/navigation/types';
import { useSessions } from '@/hooks/useSessions';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'SessionDetails'
>;

export default function SessionDetailsScreen({
  route,
  navigation,
}: Props) {
  const { sessionId } = route.params;

  const { sessions } = useSessions();

  const session = sessions.find(
    (item) => item.id === sessionId
  );

  if (!session) {
    return (
      <View style={styles.container}>
        <Text>Session not found.</Text>
      </View>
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
            { backgroundColor: session.color },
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

        <Text style={styles.label}>Schedule</Text>
        <Text style={styles.value}>
          {session.day} • {session.start_time} - {session.end_time}
        </Text>

        <Text style={styles.label}>Location</Text>
        <Text style={styles.value}>
          {session.room}
        </Text>

        <Text style={styles.label}>Available seats</Text>
        <Text style={styles.value}>
          {session.seats} seats
        </Text>
      </View>

      <Pressable
        style={styles.button}
        onPress={() =>
          navigation.navigate('BookSession', {
            sessionId: session.id,
          })
        }
      >
        <Text style={styles.buttonText}>
          Book Session
        </Text>
      </Pressable>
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

  button: {
    backgroundColor: '#0F172A',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});