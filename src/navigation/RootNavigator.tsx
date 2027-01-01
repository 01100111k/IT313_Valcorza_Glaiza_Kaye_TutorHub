import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { RootStackParamList } from '@/navigation/types';

import AppTabs from '@/navigation/AppTabs';
import AuthStack from '@/navigation/AuthStack';

import SplashScreen from '@/screens/SplashScreen';
import SessionDetailsScreen from '@/screens/SessionDetailsScreen';
import BookSessionScreen from '@/screens/BookSessionScreen';

import { useAuth } from '@/context/AuthContext';
import { useSessions } from '@/hooks/useSessions';

const Stack =
  createNativeStackNavigator<RootStackParamList>();

function AppStack() {
  const { sessions } = useSessions();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#0F172A',
        },
        headerTintColor: '#FFFFFF',
      }}
    >
      <Stack.Screen
        name="AppTabs"
        component={AppTabs}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="SessionDetails"
        component={SessionDetailsScreen}
        options={({ route }) => ({
          title:
            sessions.find(
              (item) =>
                item.id === route.params.sessionId
            )?.subject ?? 'Session Details',
        })}
      />

      <Stack.Screen
        name="BookSession"
        component={BookSessionScreen}
        options={{
          title: 'Book Session',
          presentation: 'modal',
        }}
      />
    </Stack.Navigator>
  );
}

export default function RootNavigator() {
  const { session, loading } = useAuth();

  if (loading) {
    return <SplashScreen />;
  }

  if (!session) {
    return <AuthStack />;
  }

  return <AppStack />;
}