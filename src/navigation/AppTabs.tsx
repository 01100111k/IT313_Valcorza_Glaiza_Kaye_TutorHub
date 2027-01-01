import { useCallback } from 'react';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import {
  AppTabParamList,
  RootStackParamList,
} from '@/navigation/types';

import SessionsScreen from '@/screens/SessionsScreen';
import MyBookingsScreen from '@/screens/MyBookingsScreen';
import ProfileScreen from '@/screens/ProfileScreen';

import { useBookings } from '@/hooks/useBookings';

const Tab =
  createBottomTabNavigator<AppTabParamList>();

type Props = NativeStackScreenProps<
  RootStackParamList,
  'AppTabs'
>;

export default function AppTabs({
  navigation,
}: Props) {
  const { bookings } = useBookings();

  const openSession = useCallback(
    (sessionId: number) => {
      navigation.navigate('SessionDetails', {
        sessionId,
      });
    },
    [navigation]
  );

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: '#0F172A',
        },

        headerTintColor: '#FFFFFF',

        tabBarActiveTintColor: '#0F172A',

        tabBarInactiveTintColor: '#94A3B8',

        tabBarHideOnKeyboard: true,

        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E2E8F0',
        },

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },

        tabBarIcon: ({ color, size }) => {
          const iconName =
            route.name === 'Sessions'
              ? 'calendar-outline'
              : route.name === 'My Bookings'
                ? 'bookmark-outline'
                : 'person-circle-outline';

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="Sessions"
        options={{
          headerShown: false,
        }}
      >
        {() => (
          <SessionsScreen
            onSelectSession={openSession}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="My Bookings"
        options={{
          tabBarBadge:
            bookings.length > 0
              ? bookings.length
              : undefined,
        }}
      >
        {() => (
          <MyBookingsScreen
            onSelectSession={openSession}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
      />
    </Tab.Navigator>
  );
}