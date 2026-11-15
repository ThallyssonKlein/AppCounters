import React from 'react';
import type {ReactNode} from 'react';
import {StyleSheet, useWindowDimensions, View} from 'react-native';
import type {WatchPage} from '@app-types/WatchPage';
import {WatchActionsPage} from '@components/WatchActionsPage';
import {WatchCounterPage} from '@components/WatchCounterPage';
import {useWatchInset} from '@hooks/useWatchInset';

interface WatchPageItemProps {
  page: WatchPage;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onOpenSettings: () => void;
  onResetAll: () => void;
}

export function WatchPageItem({
  page,
  onIncrement,
  onDecrement,
  onOpenSettings,
  onResetAll,
}: WatchPageItemProps) {
  if (page.kind === 'counter') {
    return (
      <WatchPageFrame>
        <WatchCounterPage
          counter={page.counter}
          onIncrement={onIncrement}
          onDecrement={onDecrement}
        />
      </WatchPageFrame>
    );
  }

  return (
    <WatchPageFrame>
      <WatchActionsPage
        hasCounters={page.hasCounters}
        onOpenSettings={onOpenSettings}
        onResetAll={onResetAll}
      />
    </WatchPageFrame>
  );
}

function WatchPageFrame({children}: {children: ReactNode}) {
  const {width, height} = useWindowDimensions();
  const inset = useWatchInset();

  return (
    <View style={[styles.page, {width, height, padding: inset}]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
