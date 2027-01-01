import { Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import SessionsScreen from './src/screens/SessionsScreen';
import { sessions } from './src/data/session';

export default function App() {
  const handleSelectSession = (sessionId: number) => {
    const session = sessions.find(
      (item) => item.id === sessionId
    );

    if (session) {
      Alert.alert(session.subject);
    }
  };

  return (
    <>
      <StatusBar style="light" />

      <SessionsScreen
        onSelectSession={handleSelectSession}
      />
    </>
  );
}