import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {theme} from '@theme/theme';

interface HomeHeaderProps {
  onOpenSettings: () => void;
}

export function HomeHeader({onOpenSettings}: HomeHeaderProps) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>My Counters</Text>
      <TouchableOpacity style={styles.settingsButton} onPress={onOpenSettings}>
        <Text style={styles.settingsButtonText}>Configure</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.xl,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.sm,
  },
  title: {
    fontSize: theme.fontSize.xxl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
  },
  settingsButton: {
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
    backgroundColor: theme.colors.neutral,
    borderRadius: theme.radius.sm,
  },
  settingsButtonText: {
    color: theme.colors.textPrimary,
    fontWeight: theme.fontWeight.semibold,
  },
});
