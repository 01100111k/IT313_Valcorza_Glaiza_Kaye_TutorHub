import {
  expect,
  test,
  jest,
} from '@jest/globals';

import {
  render,
  act,
} from '@testing-library/react-native';

import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';

import SessionsScreen from '@/screens/SessionsScreen';
import { fetchSessions } from '@/services/sessionsApi';

import { makeSession } from './fixtures';

jest.mock('@/services/sessionsApi', () => ({
  fetchSessions: jest.fn(),
}));

jest.mock('@/hooks/useBookings', () => ({
  useBookings: () => ({
    bookings: [],
    isLoading: false,
    isError: false,
    refreshing: false,
    refresh: jest.fn(),
  }),
}));

jest.mock(
  '@react-native-async-storage/async-storage',
  () => ({
    __esModule: true,

    default: {
      getItem: jest.fn(async () => null),
      setItem: jest.fn(async () => {}),
      removeItem: jest.fn(async () => {}),
    },
  })
);

test('shows session data and then an error with Retry', async () => {
  const mockedFetch = jest.mocked(fetchSessions);

  mockedFetch.mockResolvedValue([
    makeSession(),
  ]);

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retryDelay: 0,
        gcTime: 0,
      },
    },
  });

  const view = await render(
    <QueryClientProvider client={queryClient}>
      <SessionsScreen
        onSelectSession={jest.fn()}
      />
    </QueryClientProvider>
  );

  try {
    expect(
      await view.findByText('Data Structures')
    ).toBeTruthy();

    mockedFetch.mockRejectedValue(
      new Error('Network error')
    );

    await act(async () => {
      await queryClient.invalidateQueries({
        queryKey: ['sessions'],
      });
    });

    expect(
      await view.findByText(
        'Unable to load sessions. Please check your connection.'
      )
    ).toBeTruthy();

    expect(
      view.getByText('Retry')
    ).toBeTruthy();
  } finally {
    await view.unmount();
    queryClient.clear();
  }
});