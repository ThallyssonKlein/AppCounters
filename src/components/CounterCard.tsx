import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import type {CounterStepProps} from '@app-types/CounterStepProps';
import {theme} from '@theme/theme';

export function CounterCard({
  counter,
  onIncrement,
  onDecrement,
}: CounterStepProps) {
  const handleDecrement = () => onDecrement(counter.id);
  const handleIncrement = () => onIncrement(counter.id);

  return (
    <View style={styles.card}>
      <Text style={styles.name}>{counter.name}</Text>
      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.button, styles.decrementButton]}
          onPress={handleDecrement}>
          <Text style={styles.buttonText}>−</Text>
        </TouchableOpacity>
        <Text style={styles.value}>{counter.value}</Text>
        <TouchableOpacity
          style={[styles.button, styles.incrementButton]}
          onPress={handleIncrement}>
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...theme.shadow.card,
  },
  name: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.textPrimary,
    flex: 1,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  button: {
    width: theme.size.controlSmall,
    height: theme.size.controlSmall,
    borderRadius: theme.radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  decrementButton: {
    backgroundColor: theme.colors.danger,
  },
  incrementButton: {
    backgroundColor: theme.colors.success,
  },
  buttonText: {
    color: theme.colors.white,
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    lineHeight: theme.lineHeight.sm,
  },
  value: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    minWidth: theme.size.counterValueMinWidth,
    textAlign: 'center',
  },
});
