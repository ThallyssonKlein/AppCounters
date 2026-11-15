import React from 'react';
import {render, screen} from '@testing-library/react-native';
import {App} from '@app';

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn().mockResolvedValue(null),
  setItem: jest.fn().mockResolvedValue(undefined),
}));

jest.mock('react-native-safe-area-context', () =>
  jest.requireActual('react-native-safe-area-context/jest/mock').default,
);

describe('App', () => {
  it('should show the empty state on the home screen when no counters are stored', async () => {
    await render(<App />);

    expect(await screen.findByText('My Counters')).toBeOnTheScreen();
  });
});
