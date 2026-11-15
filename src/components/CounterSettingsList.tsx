import React from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import type {Counter} from '@app-types/Counter';
import type {CounterRowProps} from '@app-types/CounterRowProps';
import {CounterSettingsRow} from '@components/CounterSettingsRow';
import {theme} from '@theme/theme';

const EMPTY_MESSAGE = "You haven't created any counters yet.";

type CounterSettingsListProps = Omit<CounterRowProps, 'counter' | 'isEditing'> & {
  counters: readonly Counter[];
  editingId?: string;
};

export function CounterSettingsList({
  counters,
  editingId,
  editingName,
  onEditingNameChange,
  onStartEditing,
  onConfirmEditing,
  onDelete,
}: CounterSettingsListProps) {
  if (counters.length === 0) return <EmptySettings />;

  return (
    <FlatList
      data={counters}
      keyExtractor={counter => counter.id}
      renderItem={({item}) => (
        <CounterSettingsRow
          counter={item}
          isEditing={editingId === item.id}
          editingName={editingName}
          onEditingNameChange={onEditingNameChange}
          onStartEditing={onStartEditing}
          onConfirmEditing={onConfirmEditing}
          onDelete={onDelete}
        />
      )}
      contentContainerStyle={styles.list}
    />
  );
}

function EmptySettings() {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyText}>{EMPTY_MESSAGE}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingBottom: theme.spacing.xxl,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.xl,
  },
  emptyText: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textMuted,
    textAlign: 'center',
  },
});
