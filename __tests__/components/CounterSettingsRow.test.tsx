import React from 'react';
import {render, screen, userEvent} from '@testing-library/react-native';
import {CounterSettingsRow} from '@components/CounterSettingsRow';
import type {Counter} from '@app-types/Counter';
import {makeCounter} from '@test-utils/builders';

interface RenderRowOptions {
  counter?: Counter;
  isEditing?: boolean;
  editingName?: string;
}

function renderRow({
  counter = makeCounter(),
  isEditing = false,
  editingName = '',
}: RenderRowOptions = {}) {
  const handlers = {
    onEditingNameChange: jest.fn(),
    onStartEditing: jest.fn(),
    onConfirmEditing: jest.fn(),
    onDelete: jest.fn(),
  };
  const rendered = render(
    <CounterSettingsRow
      counter={counter}
      isEditing={isEditing}
      editingName={editingName}
      {...handlers}
    />,
  );

  return {rendered, handlers};
}

describe('CounterSettingsRow', () => {
  it('should show the name and a Rename action when not editing', async () => {
    const {rendered} = renderRow({counter: makeCounter({name: 'Steps'})});
    await rendered;

    expect(screen.getByText('Steps')).toBeOnTheScreen();
    expect(screen.getByText('Rename')).toBeOnTheScreen();
  });

  it('should start editing the counter when Rename is pressed', async () => {
    const counter = makeCounter();
    const {rendered, handlers} = renderRow({counter});
    await rendered;

    await userEvent.press(screen.getByText('Rename'));

    expect(handlers.onStartEditing).toHaveBeenCalledWith(counter);
  });

  it('should show the editing name and a Save action when editing', async () => {
    const {rendered} = renderRow({isEditing: true, editingName: 'Coffee'});
    await rendered;

    expect(screen.getByDisplayValue('Coffee')).toBeOnTheScreen();
    expect(screen.getByText('Save')).toBeOnTheScreen();
  });

  it('should confirm the edit when Save is pressed', async () => {
    const {rendered, handlers} = renderRow({isEditing: true, editingName: 'Coffee'});
    await rendered;

    await userEvent.press(screen.getByText('Save'));

    expect(handlers.onConfirmEditing).toHaveBeenCalled();
  });

  it('should ask to delete the counter when Delete is pressed', async () => {
    const counter = makeCounter();
    const {rendered, handlers} = renderRow({counter});
    await rendered;

    await userEvent.press(screen.getByText('Delete'));

    expect(handlers.onDelete).toHaveBeenCalledWith(counter);
  });
});
