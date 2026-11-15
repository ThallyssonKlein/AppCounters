import React from 'react';
import {StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';
import type {CounterRowProps} from '@app-types/CounterRowProps';
import {theme} from '@theme/theme';

export function WatchCounterRow({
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
      {isEditing ? (
        <TextInput
          style={[styles.rowName, styles.editInput]}
          value={editingName}
          onChangeText={onEditingNameChange}
          onSubmitEditing={onConfirmEditing}
          onBlur={onConfirmEditing}
          autoFocus
        />
      ) : (
        <TouchableOpacity
          style={styles.rowNameTouch}
          onPress={handleStartEditing}>
          <Text style={styles.rowName} numberOfLines={1}>
            {counter.name}
          </Text>
        </TouchableOpacity>
      )}
      <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
        <Text style={styles.deleteText}>✕</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.watchSurface,
    borderRadius: theme.radius.lg,
    paddingLeft: theme.spacing.lg,
    marginBottom: theme.spacing.sm,
  },
  rowNameTouch: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
  },
  rowName: {
    flex: 1,
    color: theme.colors.white,
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.semibold,
  },
  editInput: {
    paddingVertical: theme.spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.watchPrimary,
  },
  deleteButton: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },
  deleteText: {
    color: theme.colors.watchDanger,
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.bold,
  },
});
