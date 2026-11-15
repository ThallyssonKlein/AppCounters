import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import {theme} from '@theme/theme';

interface WatchActionsPageProps {
  hasCounters: boolean;
  onOpenSettings: () => void;
  onResetAll: () => void;
}

export function WatchActionsPage({
  hasCounters,
  onOpenSettings,
  onResetAll,
}: WatchActionsPageProps) {
  return (
    <>
      {!hasCounters && <Text style={styles.emptyText}>No counters yet</Text>}
      <TouchableOpacity style={styles.actionButton} onPress={onOpenSettings}>
        <Text style={styles.actionText}>Configure</Text>
      </TouchableOpacity>
      {hasCounters && (
        <TouchableOpacity
          style={[styles.actionButton, styles.resetButton]}
          onPress={onResetAll}>
          <Text style={[styles.actionText, styles.resetText]}>Reset all</Text>
        </TouchableOpacity>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  emptyText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textMuted,
    textAlign: 'center',
    marginBottom: theme.spacing.md,
  },
  actionButton: {
    alignSelf: 'stretch',
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radius.xl,
    backgroundColor: theme.colors.watchSurfaceRaised,
    alignItems: 'center',
    marginVertical: theme.spacing.xs,
  },
  actionText: {
    color: theme.colors.white,
    fontWeight: theme.fontWeight.semibold,
    fontSize: theme.fontSize.sm,
  },
  resetButton: {
    backgroundColor: theme.colors.watchDangerSurface,
  },
  resetText: {
    color: theme.colors.watchDanger,
  },
});
