import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../navigation/types';
import { sessions } from '../data/session';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'BookSession'
>;

export default function BookSessionScreen({
  route,
  navigation,
}: Props) {
  const session = sessions.find(
    (item) => item.id === route.params.sessionId
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Book Session
      </Text>

      <Text style={styles.subtitle}>
        {session?.subject ?? 'Session not found'}
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>
          Cancel
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#F1F5F9',
  },

  title: {
    fontSize: 24,
    color: '#0F172A',
    fontWeight: 'bold',
  },

  subtitle: {
    fontSize: 15,
    color: '#64748B',
    marginTop: 10,
  },

  button: {
    backgroundColor: '#0F172A',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});