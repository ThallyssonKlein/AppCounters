import React from 'react';
import {render, screen, userEvent} from '@testing-library/react-native';
import {WatchActionsPage} from '@components/WatchActionsPage';

describe('WatchActionsPage', () => {
  it('should hint that there are no counters and hide Reset all', async () => {
    await render(
      <WatchActionsPage hasCounters={false} onOpenSettings={jest.fn()} onResetAll={jest.fn()} />,
    );

    expect(screen.getByText('No counters yet')).toBeOnTheScreen();
    expect(screen.queryByText('Reset all')).not.toBeOnTheScreen();
  });

  it('should offer Reset all when there are counters', async () => {
    const onResetAll = jest.fn();
    await render(
      <WatchActionsPage hasCounters onOpenSettings={jest.fn()} onResetAll={onResetAll} />,
    );

    await userEvent.press(screen.getByText('Reset all'));

    expect(onResetAll).toHaveBeenCalledTimes(1);
    expect(screen.queryByText('No counters yet')).not.toBeOnTheScreen();
  });

  it('should open the settings when Configure is pressed', async () => {
    const onOpenSettings = jest.fn();
    await render(
      <WatchActionsPage hasCounters onOpenSettings={onOpenSettings} onResetAll={jest.fn()} />,
    );

    await userEvent.press(screen.getByText('Configure'));

    expect(onOpenSettings).toHaveBeenCalledTimes(1);
  });
});
