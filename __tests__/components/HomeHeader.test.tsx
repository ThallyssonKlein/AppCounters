import React from 'react';
import {render, screen, userEvent} from '@testing-library/react-native';
import {HomeHeader} from '@components/HomeHeader';

describe('HomeHeader', () => {
  it('should show the title', async () => {
    await render(<HomeHeader onOpenSettings={jest.fn()} />);

    expect(screen.getByText('My Counters')).toBeOnTheScreen();
  });

  it('should call onOpenSettings when Configure is pressed', async () => {
    const onOpenSettings = jest.fn();
    await render(<HomeHeader onOpenSettings={onOpenSettings} />);

    await userEvent.press(screen.getByText('Configure'));

    expect(onOpenSettings).toHaveBeenCalledTimes(1);
  });
});
