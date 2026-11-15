import React from 'react';
import {StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';
import type {AddCounterFormProps} from '@app-types/AddCounterFormProps';
import {theme} from '@theme/theme';

export function AddCounterForm({
  name,
  onNameChange,
  onSubmit,
}: AddCounterFormProps) {
  return (
    <View style={styles.addRow}>
      <TextInput
        style={styles.addInput}
        placeholder="Counter name (e.g. Glasses of water)"
        value={name}
        onChangeText={onNameChange}
        onSubmitEditing={onSubmit}
        returnKeyType="done"
      />
      <TouchableOpacity style={styles.addButton} onPress={onSubmit}>
        <Text style={styles.addButtonText}>Add</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  addRow: {
    flexDirection: 'row',
    marginBottom: theme.spacing.lg,
  },
  addInput: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.sm,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    fontSize: theme.fontSize.md,
    marginRight: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.neutral,
  },
  addButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.sm,
    paddingHorizontal: theme.spacing.lg,
    justifyContent: 'center',
  },
  addButtonText: {
    color: theme.colors.white,
    fontWeight: theme.fontWeight.bold,
  },
});
