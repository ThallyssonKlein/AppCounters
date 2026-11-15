import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {render, screen} from '@testing-library/react-native';
import {useIsWatch} from '@hooks/useIsWatch';
import {RootNavigator} from '@navigation/RootNavigator';

jest.mock('@hooks/useIsWatch', () => ({useIsWatch: jest.fn()}));
jest.mock('@screens/HomeScreen', () => ({
  HomeScreen: () => jest.requireActual('react').createElement(
    jest.requireActual('react-native').Text,
    null,
    'phone home',
  ),
}));
jest.mock('@screens/SettingsScreen', () => ({SettingsScreen: () => null}));
jest.mock('@screens/WatchSettingsScreen', () => ({WatchSettingsScreen: () => null}));
jest.mock('@screens/WatchHomeScreen', () => ({
  WatchHomeScreen: () => jest.requireActual('react').createElement(
    jest.requireActual('react-native').Text,
    null,
    'watch home',
  ),
}));

function renderNavigator() {
  return render(
    <NavigationContainer>
      <RootNavigator />
    </NavigationContainer>,
  );
}

describe('RootNavigator', () => {
  it('should open the phone home screen on a phone', async () => {
    jest.mocked(useIsWatch).mockReturnValue(false);

    await renderNavigator();

    expect(await screen.findByText('phone home')).toBeOnTheScreen();
  });

  it('should open the watch home screen on a watch', async () => {
    jest.mocked(useIsWatch).mockReturnValue(true);

    await renderNavigator();

    expect(await screen.findByText('watch home')).toBeOnTheScreen();
  });
});
