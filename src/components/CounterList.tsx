import React from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import type {Counter} from '@app-types/Counter';
import type {CounterStepProps} from '@app-types/CounterStepProps';
import {CounterCard} from '@components/CounterCard';
import {theme} from '@theme/theme';

const EMPTY_MESSAGE =
  'No counters yet. Tap "Configure" to create the first one.';

type CounterListProps = Omit<CounterStepProps, 'counter'> & {
  counters: readonly Counter[];
};

export function CounterList({
  counters,
  onIncrement,
  onDecrement,
}: CounterListProps) {
  if (counters.length === 0) return <EmptyCounters />;

  return (
    <FlatList
      data={counters}
      keyExtractor={counter => counter.id}
      renderItem={({item}) => (
        <CounterCard
          counter={item}
          onIncrement={onIncrement}
          onDecrement={onDecrement}
        />
      )}
      contentContainerStyle={styles.list}
    />
  );
}

function EmptyCounters() {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyText}>{EMPTY_MESSAGE}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    padding: theme.spacing.lg,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.xxxl,
  },
  emptyText: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textMuted,
    textAlign: 'center',
  },
});
