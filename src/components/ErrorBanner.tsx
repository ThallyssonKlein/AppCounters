import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {theme} from '@theme/theme';

interface ErrorBannerProps {
  message: string;
}

export function ErrorBanner({message}: ErrorBannerProps) {
  return (
    <View style={styles.container} accessibilityRole="alert">
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.dangerSurface,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
  },
  text: {
    color: theme.colors.danger,
    fontSize: theme.fontSize.sm,
    textAlign: 'center',
  },
});
