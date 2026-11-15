import React from 'react';
import {StyleSheet, Text, TextInput, TouchableOpacity} from 'react-native';
import type {AddCounterFormProps} from '@app-types/AddCounterFormProps';
import {theme} from '@theme/theme';

export function WatchAddCounterForm({
  name,
  onNameChange,
  onSubmit,
}: AddCounterFormProps) {
  return (
    <>
      <TextInput
        style={styles.input}
        placeholder="New counter"
        placeholderTextColor={theme.colors.textMuted}
        value={name}
        onChangeText={onNameChange}
        onSubmitEditing={onSubmit}
        returnKeyType="done"
      />
      <TouchableOpacity style={styles.addButton} onPress={onSubmit}>
        <Text style={styles.addButtonText}>Add</Text>
      </TouchableOpacity>
    </>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: theme.colors.watchSurface,
    color: theme.colors.white,
    borderRadius: theme.radius.lg,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    fontSize: theme.fontSize.sm,
  },
  addButton: {
    backgroundColor: theme.colors.watchPrimary,
    borderRadius: theme.radius.lg,
    paddingVertical: theme.spacing.sm,
    alignItems: 'center',
    marginTop: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  addButtonText: {
    color: theme.colors.white,
    fontWeight: theme.fontWeight.bold,
    fontSize: theme.fontSize.sm,
  },
});
