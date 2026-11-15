import React from 'react';
import {render, screen, userEvent} from '@testing-library/react-native';
import {useCounters} from '@context/CountersContext';
import {HomeScreen} from '@screens/HomeScreen';
import {confirmDestructiveAction} from '@services/confirmDialog';
import {
  makeCounter,
  makeCountersContext,
  makeHomeProps,
} from '@test-utils/builders';

jest.mock('@context/CountersContext', () => ({useCounters: jest.fn()}));
jest.mock('@services/confirmDialog', () => ({confirmDestructiveAction: jest.fn()}));
jest.mock('react-native-safe-area-context', () =>
  jest.requireActual('react-native-safe-area-context/jest/mock').default,
);

describe('HomeScreen', () => {
  it('should show the counters and the reset footer when counters exist', async () => {
    jest.mocked(useCounters).mockReturnValue(
      makeCountersContext({counters: [makeCounter({name: 'Water'})]}),
    );

    await render(<HomeScreen {...makeHomeProps()} />);

    expect(screen.getByText('Water')).toBeOnTheScreen();
    expect(screen.getByText('Reset all')).toBeOnTheScreen();
  });

  it('should hide the reset footer when there are no counters', async () => {
    jest.mocked(useCounters).mockReturnValue(makeCountersContext());

    await render(<HomeScreen {...makeHomeProps()} />);

    expect(screen.queryByText('Reset all')).not.toBeOnTheScreen();
  });

  it('should show the storage error message', async () => {
    jest
      .mocked(useCounters)
      .mockReturnValue(makeCountersContext({errorMessage: "Couldn't save your changes."}));

    await render(<HomeScreen {...makeHomeProps()} />);

    expect(screen.getByText("Couldn't save your changes.")).toBeOnTheScreen();
  });

  it('should navigate to the settings screen when Configure is pressed', async () => {
    jest.mocked(useCounters).mockReturnValue(makeCountersContext());
    const props = makeHomeProps();
    await render(<HomeScreen {...props} />);

    await userEvent.press(screen.getByText('Configure'));

    expect(props.navigation.navigate).toHaveBeenCalledWith('Settings');
  });

  it('should increment the pressed counter', async () => {
    const context = makeCountersContext({counters: [makeCounter({id: '8'})]});
    jest.mocked(useCounters).mockReturnValue(context);
    await render(<HomeScreen {...makeHomeProps()} />);

    await userEvent.press(screen.getByText('+'));

    expect(context.increment).toHaveBeenCalledWith('8');
  });

  it('should ask for confirmation and reset every counter when confirmed', async () => {
    const context = makeCountersContext({counters: [makeCounter()]});
    jest.mocked(useCounters).mockReturnValue(context);
    await render(<HomeScreen {...makeHomeProps()} />);

    await userEvent.press(screen.getByText('Reset all'));
    jest.mocked(confirmDestructiveAction).mock.calls[0][0].onConfirm();

    expect(context.resetAll).toHaveBeenCalledTimes(1);
  });
});
