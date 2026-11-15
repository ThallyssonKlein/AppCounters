import React from 'react';
import {fireEvent, render, screen, userEvent} from '@testing-library/react-native';
import {useCounters} from '@context/CountersContext';
import {SettingsScreen} from '@screens/SettingsScreen';
import {confirmDestructiveAction} from '@services/confirmDialog';
import {makeCounter, makeCountersContext} from '@test-utils/builders';

jest.mock('@context/CountersContext', () => ({useCounters: jest.fn()}));
jest.mock('@services/confirmDialog', () => ({confirmDestructiveAction: jest.fn()}));
jest.mock('react-native-safe-area-context', () =>
  jest.requireActual('react-native-safe-area-context/jest/mock').default,
);

const NAME_PLACEHOLDER = 'Counter name (e.g. Glasses of water)';

describe('SettingsScreen', () => {
  it('should list the existing counters', async () => {
    jest.mocked(useCounters).mockReturnValue(
      makeCountersContext({counters: [makeCounter({name: 'Water'})]}),
    );

    await render(<SettingsScreen />);

    expect(screen.getByText('Water')).toBeOnTheScreen();
  });

  it('should show the storage error message', async () => {
    jest
      .mocked(useCounters)
      .mockReturnValue(makeCountersContext({errorMessage: "Couldn't load your counters."}));

    await render(<SettingsScreen />);

    expect(screen.getByText("Couldn't load your counters.")).toBeOnTheScreen();
  });

  it('should add the typed counter name when Add is pressed', async () => {
    const context = makeCountersContext();
    jest.mocked(useCounters).mockReturnValue(context);
    await render(<SettingsScreen />);

    await userEvent.type(screen.getByPlaceholderText(NAME_PLACEHOLDER), 'Steps');
    await userEvent.press(screen.getByText('Add'));

    expect(context.addCounter).toHaveBeenCalledWith('Steps');
  });

  it('should rename a counter through the Rename and Save actions', async () => {
    const context = makeCountersContext({counters: [makeCounter({id: '4', name: 'Water'})]});
    jest.mocked(useCounters).mockReturnValue(context);
    await render(<SettingsScreen />);

    await userEvent.press(screen.getByText('Rename'));
    const nameInput = screen.getByDisplayValue('Water');
    fireEvent.changeText(nameInput, 'Coffee');
    await userEvent.press(screen.getByText('Save'));

    expect(context.renameCounter).toHaveBeenCalledWith('4', 'Coffee');
  });

  it('should ask for confirmation and remove the counter when confirmed', async () => {
    const context = makeCountersContext({counters: [makeCounter({id: '4', name: 'Water'})]});
    jest.mocked(useCounters).mockReturnValue(context);
    await render(<SettingsScreen />);

    await userEvent.press(screen.getByText('Delete'));
    jest.mocked(confirmDestructiveAction).mock.calls[0][0].onConfirm();

    expect(context.removeCounter).toHaveBeenCalledWith('4');
  });
});
