import React from 'react';
import {render, screen, userEvent} from '@testing-library/react-native';
import {CounterCard} from '@components/CounterCard';
import {makeCounter} from '@test-utils/builders';

describe('CounterCard', () => {
  it('should show the counter name and value', async () => {
    await render(
      <CounterCard
        counter={makeCounter({name: 'Steps', value: 12})}
        onIncrement={jest.fn()}
        onDecrement={jest.fn()}
      />,
    );

    expect(screen.getByText('Steps')).toBeOnTheScreen();
    expect(screen.getByText('12')).toBeOnTheScreen();
  });

  it('should call onIncrement with the counter id when plus is pressed', async () => {
    const onIncrement = jest.fn();
    await render(
      <CounterCard
        counter={makeCounter({id: '42'})}
        onIncrement={onIncrement}
        onDecrement={jest.fn()}
      />,
    );

    await userEvent.press(screen.getByText('+'));

    expect(onIncrement).toHaveBeenCalledWith('42');
  });

  it('should call onDecrement with the counter id when minus is pressed', async () => {
    const onDecrement = jest.fn();
    await render(
      <CounterCard
        counter={makeCounter({id: '42'})}
        onIncrement={jest.fn()}
        onDecrement={onDecrement}
      />,
    );

    await userEvent.press(screen.getByText('−'));

    expect(onDecrement).toHaveBeenCalledWith('42');
  });
});
