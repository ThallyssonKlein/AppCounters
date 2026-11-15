import React from 'react';
import {render, screen, userEvent} from '@testing-library/react-native';
import {CounterList} from '@components/CounterList';
import {makeCounter} from '@test-utils/builders';

describe('CounterList', () => {
  it('should invite the user to configure counters when there are none', async () => {
    await render(
      <CounterList counters={[]} onIncrement={jest.fn()} onDecrement={jest.fn()} />,
    );

    expect(screen.getByText(/No counters yet/)).toBeOnTheScreen();
  });

  it('should show a card for every counter', async () => {
    await render(
      <CounterList
        counters={[
          makeCounter({id: '1', name: 'Water'}),
          makeCounter({id: '2', name: 'Steps'}),
        ]}
        onIncrement={jest.fn()}
        onDecrement={jest.fn()}
      />,
    );

    expect(screen.getByText('Water')).toBeOnTheScreen();
    expect(screen.getByText('Steps')).toBeOnTheScreen();
  });

  it('should forward increments to the handler', async () => {
    const onIncrement = jest.fn();
    await render(
      <CounterList
        counters={[makeCounter({id: '9'})]}
        onIncrement={onIncrement}
        onDecrement={jest.fn()}
      />,
    );

    await userEvent.press(screen.getByText('+'));

    expect(onIncrement).toHaveBeenCalledWith('9');
  });
});
