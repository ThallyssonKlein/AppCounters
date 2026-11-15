import React from 'react';
import {Text} from 'react-native';
import {render, screen, userEvent} from '@testing-library/react-native';
import {ErrorBoundary} from '@components/ErrorBoundary';

jest.mock('@services/logger', () => ({
  logger: {info: jest.fn(), warn: jest.fn(), error: jest.fn()},
}));

interface ExplodingChildProps {
  shouldThrow: boolean;
}

function ExplodingChild({shouldThrow}: ExplodingChildProps) {
  if (shouldThrow) throw new Error('boom');

  return <Text>Healthy content</Text>;
}

describe('ErrorBoundary', () => {
  it('should render its children when nothing fails', async () => {
    await render(
      <ErrorBoundary>
        <ExplodingChild shouldThrow={false} />
      </ErrorBoundary>,
    );

    expect(screen.getByText('Healthy content')).toBeOnTheScreen();
  });

  it('should show a friendly fallback without the raw error message when a child throws', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => undefined);

    await render(
      <ErrorBoundary>
        <ExplodingChild shouldThrow />
      </ErrorBoundary>,
    );

    expect(screen.getByText('Something went wrong')).toBeOnTheScreen();
    expect(screen.queryByText('boom')).not.toBeOnTheScreen();
  });

  it('should render the children again when the user taps try again', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
    let shouldThrow = true;
    const FlakyChild = () => <ExplodingChild shouldThrow={shouldThrow} />;

    await render(
      <ErrorBoundary>
        <FlakyChild />
      </ErrorBoundary>,
    );
    shouldThrow = false;
    await userEvent.press(screen.getByText('Try again'));

    expect(screen.getByText('Healthy content')).toBeOnTheScreen();
  });
});
