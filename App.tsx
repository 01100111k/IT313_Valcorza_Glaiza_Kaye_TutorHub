import { StatusBar } from 'expo-status-bar';
import {
  Alert,
  View,
  Text,
  StyleSheet,
} from 'react-native';

import SessionCard from './src/components/SessionCard';
import { sessions } from './src/data/session';

export default function App() {
  const session = sessions[0];

  if (!session) {
    return null;
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.title}>TutorHub</Text>

        <Text style={styles.subtitle}>
          Campus Peer Tutoring
        </Text>
      </View>

      <View style={styles.content}>
        <SessionCard
          session={session}
          booked={false}
          onPress={() =>
            Alert.alert(session.subject)
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },

  header: {
    backgroundColor: '#0F172A',
    paddingTop: 60,
    paddingBottom: 24,
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  subtitle: {
    fontSize: 14,
    color: '#CBD5E1',
    marginTop: 5,
  },

  content: {
    padding: 16,
  },
});