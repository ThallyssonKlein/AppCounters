import React from 'react';
import {render, screen, userEvent} from '@testing-library/react-native';
import {CounterSettingsList} from '@components/CounterSettingsList';
import type {Counter} from '@app-types/Counter';
import {makeCounter} from '@test-utils/builders';

function renderList(counters: Counter[], editingId?: string) {
  const onDelete = jest.fn();
  const rendered = render(
    <CounterSettingsList
      counters={counters}
      editingId={editingId}
      editingName="Coffee"
      onEditingNameChange={jest.fn()}
      onStartEditing={jest.fn()}
      onConfirmEditing={jest.fn()}
      onDelete={onDelete}
    />,
  );

  return {rendered, onDelete};
}

describe('CounterSettingsList', () => {
  it('should say there are no counters when the list is empty', async () => {
    await renderList([]).rendered;

    expect(screen.getByText("You haven't created any counters yet.")).toBeOnTheScreen();
  });

  it('should show a row for every counter', async () => {
    await renderList([
      makeCounter({id: '1', name: 'Water'}),
      makeCounter({id: '2', name: 'Steps'}),
    ]).rendered;

    expect(screen.getByText('Water')).toBeOnTheScreen();
    expect(screen.getByText('Steps')).toBeOnTheScreen();
  });

  it('should put only the edited counter in editing mode', async () => {
    await renderList(
      [makeCounter({id: '1', name: 'Water'}), makeCounter({id: '2', name: 'Steps'})],
      '1',
    ).rendered;

    expect(screen.getByDisplayValue('Coffee')).toBeOnTheScreen();
    expect(screen.getByText('Steps')).toBeOnTheScreen();
  });

  it('should forward delete requests with the counter', async () => {
    const counter = makeCounter();
    const {rendered, onDelete} = renderList([counter]);
    await rendered;

    await userEvent.press(screen.getByText('Delete'));

    expect(onDelete).toHaveBeenCalledWith(counter);
  });
});
