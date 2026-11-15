import React from 'react';
import {StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useCounters} from '@context/CountersContext';
import {CounterList} from '@components/CounterList';
import {ErrorBanner} from '@components/ErrorBanner';
import {HomeHeader} from '@components/HomeHeader';
import {ResetAllFooter} from '@components/ResetAllFooter';
import {ROUTES} from '@navigation/routes';
import type {HomeScreenProps} from '@navigation/types';
import {confirmDestructiveAction} from '@services/confirmDialog';
import {theme} from '@theme/theme';

export function HomeScreen({navigation}: HomeScreenProps) {
  const {counters, errorMessage, increment, decrement, resetAll} =
    useCounters();

  const handleOpenSettings = () => navigation.navigate(ROUTES.settings);
  const handleResetAll = () =>
    confirmDestructiveAction({
      title: 'Reset all counters',
      message: 'Are you sure you want to reset all counters?',
      confirmLabel: 'Reset',
      onConfirm: resetAll,
    });

  return (
    <SafeAreaView style={styles.container}>
      <HomeHeader onOpenSettings={handleOpenSettings} />
      {errorMessage && <ErrorBanner message={errorMessage} />}
      <CounterList
        counters={counters}
        onIncrement={increment}
        onDecrement={decrement}
      />
      {counters.length > 0 && <ResetAllFooter onResetAll={handleResetAll} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
});
