import {
  describe,
  expect,
  test,
  jest,
} from '@jest/globals';

import {
  render,
  fireEvent,
} from '@testing-library/react-native';

import SessionCard from '@/components/SessionCard';

import { makeSession } from './fixtures';

describe('SessionCard', () => {
  test('displays session information and booked badge', async () => {
    const { getByText } = await render(
      <SessionCard
        session={makeSession()}
        booked={true}
        onPress={jest.fn()}
      />
    );

    expect(
      getByText('Data Structures')
    ).toBeTruthy();

    expect(
      getByText('Programming')
    ).toBeTruthy();

    expect(
      getByText('Booked')
    ).toBeTruthy();
  });

  test('calls onPress when the card is pressed', async () => {
    const onPress = jest.fn();

    const { getByText } = await render(
      <SessionCard
        session={makeSession()}
        booked={false}
        onPress={onPress}
      />
    );

    await fireEvent.press(
      getByText('Data Structures')
    );

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});