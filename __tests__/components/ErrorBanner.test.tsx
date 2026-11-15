import React from 'react';
import {render, screen} from '@testing-library/react-native';
import {ErrorBanner} from '@components/ErrorBanner';

describe('ErrorBanner', () => {
  it('should show the given message', async () => {
    await render(<ErrorBanner message="Couldn't save your changes." />);

    expect(screen.getByText("Couldn't save your changes.")).toBeOnTheScreen();
  });
});
