import {
  Component,
  type ReactNode,
} from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

type Props = {
  children: ReactNode;
};

type State = {
  hasError: boolean;
};

export default class ErrorBoundary extends Component<
  Props,
  State
> {
  state: State = {
    hasError: false,
  };

  static getDerivedStateFromError(): State {
    return {
      hasError: true,
    };
  }

  handleReset = () => {
    this.setState({
      hasError: false,
    });
  };

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.container}>
          <Text style={styles.title}>
            Something went wrong
          </Text>

          <Text style={styles.message}>
            An unexpected error occurred.
            Please try again.
          </Text>

          <Pressable
            style={styles.button}
            onPress={this.handleReset}
          >
            <Text style={styles.buttonText}>
              Try Again
            </Text>
          </Pressable>
        </View>
      );
    }

    return this.props.children;
  }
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F172A',
  },

  message: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 24,
  },

  button: {
    backgroundColor: '#0F172A',
    paddingHorizontal: 30,
    paddingVertical: 14,
    borderRadius: 12,
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});