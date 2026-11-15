import React from 'react';
import {render, screen, userEvent} from '@testing-library/react-native';
import {WatchCounterPage} from '@components/WatchCounterPage';
import {makeCounter} from '@test-utils/builders';

describe('WatchCounterPage', () => {
  it('should show the counter name and value', async () => {
    await render(
      <WatchCounterPage
        counter={makeCounter({name: 'Steps', value: 8})}
        onIncrement={jest.fn()}
        onDecrement={jest.fn()}
      />,
    );

    expect(screen.getByText('Steps')).toBeOnTheScreen();
    expect(screen.getByText('8')).toBeOnTheScreen();
  });

  it('should call onIncrement with the counter id when plus is pressed', async () => {
    const onIncrement = jest.fn();
    await render(
      <WatchCounterPage
        counter={makeCounter({id: '5'})}
        onIncrement={onIncrement}
        onDecrement={jest.fn()}
      />,
    );

    await userEvent.press(screen.getByText('+'));

    expect(onIncrement).toHaveBeenCalledWith('5');
  });

  it('should call onDecrement with the counter id when minus is pressed', async () => {
    const onDecrement = jest.fn();
    await render(
      <WatchCounterPage
        counter={makeCounter({id: '5'})}
        onIncrement={jest.fn()}
        onDecrement={onDecrement}
      />,
    );

    await userEvent.press(screen.getByText('−'));

    expect(onDecrement).toHaveBeenCalledWith('5');
  });
});
