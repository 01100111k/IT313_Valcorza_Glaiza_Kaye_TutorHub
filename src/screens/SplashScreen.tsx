import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <Ionicons
        name="school-outline"
        size={72}
        color="#FFFFFF"
      />

      <Text style={styles.title}>
        TutorHub
      </Text>

      <Text style={styles.subtitle}>
        Campus Peer Tutoring
      </Text>

      <ActivityIndicator
        size="large"
        color="#FFFFFF"
        style={styles.loader}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 20,
  },

  subtitle: {
    fontSize: 15,
    color: '#CBD5E1',
    marginTop: 8,
  },

  loader: {
    marginTop: 30,
  },
});