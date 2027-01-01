import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function MyBookingsScreen() {
  return (
    <View style={styles.container}>
      <Ionicons
        name="bookmark-outline"
        size={64}
        color="#94A3B8"
      />

      <Text style={styles.title}>
        No bookings yet
      </Text>

      <Text style={styles.subtitle}>
        Your booked tutoring sessions will appear here.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 16,
  },

  subtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
  },
});