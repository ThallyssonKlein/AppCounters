import React from 'react';
import {render, screen, userEvent} from '@testing-library/react-native';
import {useCounters} from '@context/CountersContext';
import {WatchHomeScreen} from '@screens/WatchHomeScreen';
import {confirmDestructiveAction} from '@services/confirmDialog';
import {
  makeCounter,
  makeCountersContext,
  makeHomeProps,
} from '@test-utils/builders';

jest.mock('@context/CountersContext', () => ({useCounters: jest.fn()}));
jest.mock('@services/confirmDialog', () => ({confirmDestructiveAction: jest.fn()}));

describe('WatchHomeScreen', () => {
  it('should show the actions page only when there are no counters', async () => {
    jest.mocked(useCounters).mockReturnValue(makeCountersContext());

    await render(<WatchHomeScreen {...makeHomeProps()} />);

    expect(screen.getByText('No counters yet')).toBeOnTheScreen();
    expect(screen.queryByTestId('active-page-dot')).not.toBeOnTheScreen();
  });

  it('should show a page per counter with page dots', async () => {
    jest.mocked(useCounters).mockReturnValue(
      makeCountersContext({counters: [makeCounter({name: 'Water'})]}),
    );

    await render(<WatchHomeScreen {...makeHomeProps()} />);

    expect(screen.getByText('Water')).toBeOnTheScreen();
    expect(screen.getByTestId('active-page-dot')).toBeOnTheScreen();
  });

  it('should show the storage error message', async () => {
    jest
      .mocked(useCounters)
      .mockReturnValue(makeCountersContext({errorMessage: "Couldn't save your changes."}));

    await render(<WatchHomeScreen {...makeHomeProps()} />);

    expect(screen.getByText("Couldn't save your changes.")).toBeOnTheScreen();
  });

  it('should increment the counter when plus is pressed', async () => {
    const context = makeCountersContext({counters: [makeCounter({id: '6'})]});
    jest.mocked(useCounters).mockReturnValue(context);
    await render(<WatchHomeScreen {...makeHomeProps()} />);

    await userEvent.press(screen.getByText('+'));

    expect(context.increment).toHaveBeenCalledWith('6');
  });

  it('should navigate to the settings screen from the actions page', async () => {
    jest.mocked(useCounters).mockReturnValue(makeCountersContext());
    const props = makeHomeProps();
    await render(<WatchHomeScreen {...props} />);

    await userEvent.press(screen.getByText('Configure'));

    expect(props.navigation.navigate).toHaveBeenCalledWith('Settings');
  });

  it('should reset every counter once the confirmation is accepted', async () => {
    const context = makeCountersContext({counters: [makeCounter()]});
    jest.mocked(useCounters).mockReturnValue(context);
    await render(<WatchHomeScreen {...makeHomeProps()} />);

    await userEvent.press(screen.getByText('Reset all'));
    jest.mocked(confirmDestructiveAction).mock.calls[0][0].onConfirm();

    expect(context.resetAll).toHaveBeenCalledTimes(1);
  });
});
