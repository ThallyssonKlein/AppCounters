import React from 'react';
import {ScrollView, StyleSheet, Text, TouchableOpacity} from 'react-native';
import {useCounters} from '@context/CountersContext';
import {useAddCounterForm} from '@hooks/useAddCounterForm';
import {useCounterRename} from '@hooks/useCounterRename';
import {useWatchInset} from '@hooks/useWatchInset';
import {ErrorBanner} from '@components/ErrorBanner';
import {WatchAddCounterForm} from '@components/WatchAddCounterForm';
import {WatchCounterRow} from '@components/WatchCounterRow';
import type {SettingsScreenProps} from '@navigation/types';
import {confirmDestructiveAction} from '@services/confirmDialog';
import type {Counter} from '@app-types/Counter';
import {theme} from '@theme/theme';

export function WatchSettingsScreen({navigation}: SettingsScreenProps) {
  const {counters, errorMessage, removeCounter} = useCounters();
  const {newName, setNewName, submitNewCounter} = useAddCounterForm();
  const {editingId, editingName, setEditingName, startEditing, confirmEditing} =
    useCounterRename();
  const inset = useWatchInset();

  const handleDone = () => navigation.goBack();
  const handleDelete = (counter: Counter) =>
    confirmDestructiveAction({
      title: 'Delete?',
      message: `"${counter.name}" will be removed.`,
      confirmLabel: 'Delete',
      onConfirm: () => removeCounter(counter.id),
    });

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{paddingHorizontal: inset, paddingVertical: inset}}
      keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Counters</Text>
      {errorMessage && <ErrorBanner message={errorMessage} />}
      <WatchAddCounterForm
        name={newName}
        onNameChange={setNewName}
        onSubmit={submitNewCounter}
      />
      {counters.map(counter => (
        <WatchCounterRow
          key={counter.id}
          counter={counter}
          isEditing={editingId === counter.id}
          editingName={editingName}
          onEditingNameChange={setEditingName}
          onStartEditing={startEditing}
          onConfirmEditing={confirmEditing}
          onDelete={handleDelete}
        />
      ))}
      <TouchableOpacity style={styles.doneButton} onPress={handleDone}>
        <Text style={styles.doneText}>Done</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.black,
  },
  title: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.white,
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },
  doneButton: {
    backgroundColor: theme.colors.watchSurfaceRaised,
    borderRadius: theme.radius.lg,
    paddingVertical: theme.spacing.sm,
    alignItems: 'center',
    marginTop: theme.spacing.sm,
  },
  doneText: {
    color: theme.colors.white,
    fontWeight: theme.fontWeight.semibold,
    fontSize: theme.fontSize.sm,
  },
});
