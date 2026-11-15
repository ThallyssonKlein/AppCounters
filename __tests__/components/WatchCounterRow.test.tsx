import React from 'react';
import {render, screen, userEvent} from '@testing-library/react-native';
import {WatchCounterRow} from '@components/WatchCounterRow';
import {makeCounter} from '@test-utils/builders';

function renderRow(isEditing: boolean) {
  const counter = makeCounter({name: 'Steps'});
  const handlers = {
    onEditingNameChange: jest.fn(),
    onStartEditing: jest.fn(),
    onConfirmEditing: jest.fn(),
    onDelete: jest.fn(),
  };
  const rendered = render(
    <WatchCounterRow
      counter={counter}
      isEditing={isEditing}
      editingName="Coffee"
      {...handlers}
    />,
  );

  return {rendered, counter, handlers};
}

describe('WatchCounterRow', () => {
  it('should start editing when the name is pressed', async () => {
    const {rendered, counter, handlers} = renderRow(false);
    await rendered;

    await userEvent.press(screen.getByText('Steps'));

    expect(handlers.onStartEditing).toHaveBeenCalledWith(counter);
  });

  it('should show an input with the editing name while editing', async () => {
    await renderRow(true).rendered;

    expect(screen.getByDisplayValue('Coffee')).toBeOnTheScreen();
    expect(screen.queryByText('Steps')).not.toBeOnTheScreen();
  });

  it('should ask to delete the counter when the delete mark is pressed', async () => {
    const {rendered, counter, handlers} = renderRow(false);
    await rendered;

    await userEvent.press(screen.getByText('✕'));

    expect(handlers.onDelete).toHaveBeenCalledWith(counter);
  });
});
