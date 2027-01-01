import {
  describe,
  expect,
  test,
} from '@jest/globals';

import { filterSessions } from '@/utils/filterSessions';
import { hasConflict } from '@/utils/hasConflict';
import { distanceM } from '@/utils/distance';

import { makeSession } from './fixtures';

const programming = makeSession();

const math = makeSession({
  id: 2,
  subject: 'Calculus 1',
  tutor: 'Miguel Santos',
  category: 'Math',
  start_time: '15:30',
  end_time: '17:00',
});

describe('filterSessions', () => {
  test('searches subject without case sensitivity', () => {
    const result = filterSessions(
      [programming, math],
      'DATA STRUCTURES',
      'All'
    );

    expect(result).toEqual([programming]);
  });

  test('searches tutor name', () => {
    const result = filterSessions(
      [programming, math],
      'miguel',
      'All'
    );

    expect(result).toEqual([math]);
  });

  test('combines search and category filters', () => {
    const result = filterSessions(
      [programming, math],
      'data',
      'Math'
    );

    expect(result).toEqual([]);
  });
});

describe('hasConflict', () => {
  test('detects overlapping sessions', () => {
    expect(
      hasConflict(math, [programming])
    ).toEqual(programming);
  });

  test('allows sessions with touching times', () => {
    const candidate = makeSession({
      id: 3,
      start_time: '16:30',
      end_time: '18:00',
    });

    expect(
      hasConflict(candidate, [programming])
    ).toBeNull();
  });

  test('allows sessions on different days', () => {
    const candidate = makeSession({
      id: 4,
      day: 'Tue',
    });

    expect(
      hasConflict(candidate, [programming])
    ).toBeNull();
  });

  test('allows a session when there are no bookings', () => {
    expect(
      hasConflict(programming, [])
    ).toBeNull();
  });

  test('does not conflict with itself', () => {
    expect(
      hasConflict(programming, [programming])
    ).toBeNull();
  });
});

describe('distanceM', () => {
  test('returns zero for identical coordinates', () => {
    expect(
      distanceM(8.4542, 124.6319, 8.4542, 124.6319)
    ).toBe(0);
  });

  test('returns an approximate distance in meters', () => {
    const distance = distanceM(
      0,
      0,
      0.001,
      0
    );

    expect(distance).toBeGreaterThan(110);
    expect(distance).toBeLessThan(112);
  });
});