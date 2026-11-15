import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import type {CounterStepProps} from '@app-types/CounterStepProps';
import {theme} from '@theme/theme';

const COUNTER_NAME_MAX_LINES = 2;

export function WatchCounterPage({
  counter,
  onIncrement,
  onDecrement,
}: CounterStepProps) {
  const handleDecrement = () => onDecrement(counter.id);
  const handleIncrement = () => onIncrement(counter.id);

  return (
    <>
      <Text style={styles.name} numberOfLines={COUNTER_NAME_MAX_LINES}>
        {counter.name}
      </Text>
      <Text style={styles.value} numberOfLines={1} adjustsFontSizeToFit>
        {counter.value}
      </Text>
      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.button, styles.decrementButton]}
          onPress={handleDecrement}>
          <Text style={styles.buttonText}>−</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.incrementButton]}
          onPress={handleIncrement}>
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  name: {
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.watchTextSecondary,
    textAlign: 'center',
  },
  value: {
    fontSize: theme.fontSize.display,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.white,
    marginVertical: theme.spacing.xs,
  },
  controls: {
    flexDirection: 'row',
    gap: theme.spacing.lg,
  },
  button: {
    width: theme.size.controlLarge,
    height: theme.size.controlLarge,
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
    fontSize: theme.fontSize.xxl,
    fontWeight: theme.fontWeight.bold,
    lineHeight: theme.lineHeight.md,
  },
});
