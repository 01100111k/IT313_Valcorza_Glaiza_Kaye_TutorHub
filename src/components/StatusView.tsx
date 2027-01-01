import {
  View,
  Text,
  ActivityIndicator,
  Pressable,
  StyleSheet,
} from 'react-native';

type StatusViewProps = {
  type: 'loading' | 'error' | 'empty';
  message: string;
  onRetry?: () => void;
};

export default function StatusView({
  type,
  message,
  onRetry,
}: StatusViewProps) {
  return (
    <View style={styles.container}>
      {type === 'loading' && (
        <ActivityIndicator
          size="large"
          color="#0F172A"
        />
      )}

      <Text style={styles.message}>
        {message}
      </Text>

      {type === 'error' && onRetry && (
        <Pressable
          style={styles.button}
          onPress={onRetry}
        >
          <Text style={styles.buttonText}>
            Retry
          </Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 14,
  },

  message: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
  },

  button: {
    backgroundColor: '#0F172A',
    borderRadius: 10,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});