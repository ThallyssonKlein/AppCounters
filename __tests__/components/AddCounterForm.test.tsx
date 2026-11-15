import React from 'react';
import {render, screen, userEvent} from '@testing-library/react-native';
import {AddCounterForm} from '@components/AddCounterForm';

const NAME_PLACEHOLDER = 'Counter name (e.g. Glasses of water)';

describe('AddCounterForm', () => {
  it('should show the current name', async () => {
    await render(
      <AddCounterForm name="Water" onNameChange={jest.fn()} onSubmit={jest.fn()} />,
    );

    expect(screen.getByPlaceholderText(NAME_PLACEHOLDER)).toHaveDisplayValue('Water');
  });

  it('should report typed text through onNameChange', async () => {
    const onNameChange = jest.fn();
    await render(
      <AddCounterForm name="" onNameChange={onNameChange} onSubmit={jest.fn()} />,
    );

    await userEvent.type(screen.getByPlaceholderText(NAME_PLACEHOLDER), 'W');

    expect(onNameChange).toHaveBeenCalledWith('W');
  });

  it('should call onSubmit when Add is pressed', async () => {
    const onSubmit = jest.fn();
    await render(
      <AddCounterForm name="" onNameChange={jest.fn()} onSubmit={onSubmit} />,
    );

    await userEvent.press(screen.getByText('Add'));

    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});
