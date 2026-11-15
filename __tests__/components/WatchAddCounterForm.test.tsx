import React from 'react';
import {render, screen, userEvent} from '@testing-library/react-native';
import {WatchAddCounterForm} from '@components/WatchAddCounterForm';

describe('WatchAddCounterForm', () => {
  it('should report typed text through onNameChange', async () => {
    const onNameChange = jest.fn();
    await render(
      <WatchAddCounterForm name="" onNameChange={onNameChange} onSubmit={jest.fn()} />,
    );

    await userEvent.type(screen.getByPlaceholderText('New counter'), 'W');

    expect(onNameChange).toHaveBeenCalledWith('W');
  });

  it('should call onSubmit when Add is pressed', async () => {
    const onSubmit = jest.fn();
    await render(
      <WatchAddCounterForm name="" onNameChange={jest.fn()} onSubmit={onSubmit} />,
    );

    await userEvent.press(screen.getByText('Add'));

    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});
