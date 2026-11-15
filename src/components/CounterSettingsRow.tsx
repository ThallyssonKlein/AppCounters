import React from 'react';
import {StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';
import type {CounterRowProps} from '@app-types/CounterRowProps';
import {theme} from '@theme/theme';

export function CounterSettingsRow({
  counter,
  isEditing,
  editingName,
  onEditingNameChange,
  onStartEditing,
  onConfirmEditing,
  onDelete,
}: CounterRowProps) {
  const handleStartEditing = () => onStartEditing(counter);
  const handleDelete = () => onDelete(counter);

  return (
    <View style={styles.row}>
      <RowTitle
        name={counter.name}
        isEditing={isEditing}
        editingName={editingName}
        onEditingNameChange={onEditingNameChange}
        onConfirmEditing={onConfirmEditing}
      />
      <View style={styles.rowActions}>
        <RenameAction
          isEditing={isEditing}
          onStartEditing={handleStartEditing}
          onConfirmEditing={onConfirmEditing}
        />
        <TouchableOpacity
          style={[styles.smallButton, styles.deleteButton]}
          onPress={handleDelete}>
          <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

interface RowTitleProps {
  name: string;
  isEditing: boolean;
  editingName: string;
  onEditingNameChange: (name: string) => void;
  onConfirmEditing: () => void;
}

function RowTitle({
  name,
  isEditing,
  editingName,
  onEditingNameChange,
  onConfirmEditing,
}: RowTitleProps) {
  if (!isEditing) return <Text style={styles.rowName}>{name}</Text>;

  return (
    <TextInput
      style={styles.editInput}
      value={editingName}
      onChangeText={onEditingNameChange}
      onSubmitEditing={onConfirmEditing}
      onBlur={onConfirmEditing}
      autoFocus
    />
  );
}

interface RenameActionProps {
  isEditing: boolean;
  onStartEditing: () => void;
  onConfirmEditing: () => void;
}

function RenameAction({
  isEditing,
  onStartEditing,
  onConfirmEditing,
}: RenameActionProps) {
  if (isEditing) {
    return (
      <TouchableOpacity style={styles.smallButton} onPress={onConfirmEditing}>
        <Text style={styles.smallButtonText}>Save</Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity style={styles.smallButton} onPress={onStartEditing}>
      <Text style={styles.smallButtonText}>Rename</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  rowName: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.md,
  },
  editInput: {
    fontSize: theme.fontSize.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.primary,
    marginBottom: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
  },
  rowActions: {
    flexDirection: 'row',
  },
  smallButton: {
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.neutral,
    borderRadius: theme.radius.sm,
    marginRight: theme.spacing.sm,
  },
  smallButtonText: {
    color: theme.colors.textPrimary,
    fontWeight: theme.fontWeight.semibold,
  },
  deleteButton: {
    backgroundColor: theme.colors.dangerSurface,
  },
  deleteButtonText: {
    color: theme.colors.danger,
    fontWeight: theme.fontWeight.semibold,
  },
});
