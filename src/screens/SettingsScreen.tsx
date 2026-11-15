import React from 'react';
import {KeyboardAvoidingView, Platform, StyleSheet, Text} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useCounters} from '@context/CountersContext';
import {useAddCounterForm} from '@hooks/useAddCounterForm';
import {useCounterRename} from '@hooks/useCounterRename';
import {AddCounterForm} from '@components/AddCounterForm';
import {CounterSettingsList} from '@components/CounterSettingsList';
import {ErrorBanner} from '@components/ErrorBanner';
import {confirmDestructiveAction} from '@services/confirmDialog';
import type {Counter} from '@app-types/Counter';
import {theme} from '@theme/theme';

const KEYBOARD_AVOIDING_BEHAVIOR = Platform.select({ios: 'padding' as const});

export function SettingsScreen() {
  const {counters, errorMessage, removeCounter} = useCounters();
  const {newName, setNewName, submitNewCounter} = useAddCounterForm();
  const {editingId, editingName, setEditingName, startEditing, confirmEditing} =
    useCounterRename();

  const handleDelete = (counter: Counter) =>
    confirmDestructiveAction({
      title: 'Delete counter',
      message: `Are you sure you want to delete "${counter.name}"?`,
      confirmLabel: 'Delete',
      onConfirm: () => removeCounter(counter.id),
    });

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={KEYBOARD_AVOIDING_BEHAVIOR}>
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Configure Counters</Text>
        {errorMessage && <ErrorBanner message={errorMessage} />}
        <AddCounterForm
          name={newName}
          onNameChange={setNewName}
          onSubmit={submitNewCounter}
        />
        <CounterSettingsList
          counters={counters}
          editingId={editingId}
          editingName={editingName}
          onEditingNameChange={setEditingName}
          onStartEditing={startEditing}
          onConfirmEditing={confirmEditing}
          onDelete={handleDelete}
        />
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.spacing.xl,
    paddingTop: theme.spacing.lg,
  },
  title: {
    fontSize: theme.fontSize.xxl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.lg,
  },
});
