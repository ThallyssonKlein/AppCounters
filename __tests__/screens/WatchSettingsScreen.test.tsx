import React from 'react';
import {render, screen, userEvent} from '@testing-library/react-native';
import {useCounters} from '@context/CountersContext';
import {WatchSettingsScreen} from '@screens/WatchSettingsScreen';
import {confirmDestructiveAction} from '@services/confirmDialog';
import {
  makeCounter,
  makeCountersContext,
  makeSettingsProps,
} from '@test-utils/builders';

jest.mock('@context/CountersContext', () => ({useCounters: jest.fn()}));
jest.mock('@services/confirmDialog', () => ({confirmDestructiveAction: jest.fn()}));

describe('WatchSettingsScreen', () => {
  it('should list the existing counters', async () => {
    jest.mocked(useCounters).mockReturnValue(
      makeCountersContext({counters: [makeCounter({name: 'Water'})]}),
    );

    await render(<WatchSettingsScreen {...makeSettingsProps()} />);

    expect(screen.getByText('Water')).toBeOnTheScreen();
  });

  it('should show the storage error message', async () => {
    jest
      .mocked(useCounters)
      .mockReturnValue(makeCountersContext({errorMessage: "Couldn't load your counters."}));

    await render(<WatchSettingsScreen {...makeSettingsProps()} />);

    expect(screen.getByText("Couldn't load your counters.")).toBeOnTheScreen();
  });

  it('should add the typed counter name when Add is pressed', async () => {
    const context = makeCountersContext();
    jest.mocked(useCounters).mockReturnValue(context);
    await render(<WatchSettingsScreen {...makeSettingsProps()} />);

    await userEvent.type(screen.getByPlaceholderText('New counter'), 'Steps');
    await userEvent.press(screen.getByText('Add'));

    expect(context.addCounter).toHaveBeenCalledWith('Steps');
  });

  it('should ask for confirmation and remove the counter when confirmed', async () => {
    const context = makeCountersContext({counters: [makeCounter({id: '4'})]});
    jest.mocked(useCounters).mockReturnValue(context);
    await render(<WatchSettingsScreen {...makeSettingsProps()} />);

    await userEvent.press(screen.getByText('✕'));
    jest.mocked(confirmDestructiveAction).mock.calls[0][0].onConfirm();

    expect(context.removeCounter).toHaveBeenCalledWith('4');
  });

  it('should go back when Done is pressed', async () => {
    jest.mocked(useCounters).mockReturnValue(makeCountersContext());
    const props = makeSettingsProps();
    await render(<WatchSettingsScreen {...props} />);

    await userEvent.press(screen.getByText('Done'));

    expect(props.navigation.goBack).toHaveBeenCalledTimes(1);
  });
});
