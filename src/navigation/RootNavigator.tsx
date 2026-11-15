import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useIsWatch} from '@hooks/useIsWatch';
import {ROUTES} from '@navigation/routes';
import type {RootStackParamList} from '@navigation/types';
import {HomeScreen} from '@screens/HomeScreen';
import {SettingsScreen} from '@screens/SettingsScreen';
import {WatchHomeScreen} from '@screens/WatchHomeScreen';
import {WatchSettingsScreen} from '@screens/WatchSettingsScreen';

const SETTINGS_SCREEN_TITLE = 'Configure Counters';
const HIDDEN_HEADER_OPTIONS = {headerShown: false};
const PHONE_SETTINGS_OPTIONS = {title: SETTINGS_SCREEN_TITLE};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const isWatch = useIsWatch();
  const HomeComponent = isWatch ? WatchHomeScreen : HomeScreen;
  const SettingsComponent = isWatch ? WatchSettingsScreen : SettingsScreen;
  const settingsOptions = isWatch
    ? HIDDEN_HEADER_OPTIONS
    : PHONE_SETTINGS_OPTIONS;

  return (
    <Stack.Navigator initialRouteName={ROUTES.home}>
      <Stack.Screen
        name={ROUTES.home}
        component={HomeComponent}
        options={HIDDEN_HEADER_OPTIONS}
      />
      <Stack.Screen
        name={ROUTES.settings}
        component={SettingsComponent}
        options={settingsOptions}
      />
    </Stack.Navigator>
  );
}
