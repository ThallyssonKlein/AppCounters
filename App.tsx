import React from 'react';
import {StatusBar, useColorScheme} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {NavigationContainer} from '@react-navigation/native';
import {CountersProvider} from '@context/CountersContext';
import {useIsWatch} from '@hooks/useIsWatch';
import {ErrorBoundary} from '@components/ErrorBoundary';
import {RootNavigator} from '@navigation/RootNavigator';

export function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const isWatch = useIsWatch();

  return (
    <ErrorBoundary>
      <SafeAreaProvider>
        <StatusBar
          barStyle={isDarkMode || isWatch ? 'light-content' : 'dark-content'}
          hidden={isWatch}
        />
        <CountersProvider>
          <NavigationContainer>
            <RootNavigator />
          </NavigationContainer>
        </CountersProvider>
      </SafeAreaProvider>
    </ErrorBoundary>
  );
}
