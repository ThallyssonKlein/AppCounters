import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {theme} from '@theme/theme';

interface ResetAllFooterProps {
  onResetAll: () => void;
}

export function ResetAllFooter({onResetAll}: ResetAllFooterProps) {
  return (
    <View style={styles.footer}>
      <TouchableOpacity style={styles.resetButton} onPress={onResetAll}>
        <Text style={styles.resetButtonText}>Reset all</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.neutral,
  },
  resetButton: {
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.dangerSurface,
    alignItems: 'center',
  },
  resetButtonText: {
    color: theme.colors.danger,
    fontWeight: theme.fontWeight.bold,
    fontSize: theme.fontSize.md,
  },
});
