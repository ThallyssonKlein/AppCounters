import React, {Component} from 'react';
import type {ErrorInfo, ReactNode} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {logger} from '@services/logger';
import {theme} from '@theme/theme';

const FALLBACK_TITLE = 'Something went wrong';
const FALLBACK_MESSAGE = 'The app hit an unexpected problem.';
const RETRY_LABEL = 'Try again';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {hasError: false};

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {hasError: true};
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    logger.error(
      `[ErrorBoundary] render failed: ${errorInfo.componentStack}`,
      error,
    );
  }

  private handleRetry = (): void => {
    this.setState({hasError: false});
  };

  render(): ReactNode {
    if (!this.state.hasError) return this.props.children;

    return (
      <ErrorFallback onRetry={this.handleRetry} />
    );
  }
}

interface ErrorFallbackProps {
  onRetry: () => void;
}

function ErrorFallback({onRetry}: ErrorFallbackProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{FALLBACK_TITLE}</Text>
      <Text style={styles.message}>{FALLBACK_MESSAGE}</Text>
      <TouchableOpacity style={styles.button} onPress={onRetry}>
        <Text style={styles.buttonText}>{RETRY_LABEL}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.xxl,
    backgroundColor: theme.colors.background,
  },
  title: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
  },
  message: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textMuted,
    textAlign: 'center',
    marginBottom: theme.spacing.xxl,
  },
  button: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.sm,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.xxl,
  },
  buttonText: {
    color: theme.colors.white,
    fontWeight: theme.fontWeight.bold,
  },
});
