import React from 'react';
import {render, screen, userEvent} from '@testing-library/react-native';
import {WatchPageItem} from '@components/WatchPageItem';
import type {WatchPage} from '@app-types/WatchPage';
import {makeCounter} from '@test-utils/builders';

function renderPage(page: WatchPage) {
  const handlers = {
    onIncrement: jest.fn(),
    onDecrement: jest.fn(),
    onOpenSettings: jest.fn(),
    onResetAll: jest.fn(),
  };

  return {rendered: render(<WatchPageItem page={page} {...handlers} />), handlers};
}

describe('WatchPageItem', () => {
  it('should render a counter page for a counter', async () => {
    const {rendered, handlers} = renderPage({
      kind: 'counter',
      counter: makeCounter({id: '3', name: 'Steps'}),
    });
    await rendered;

    await userEvent.press(screen.getByText('+'));

    expect(screen.getByText('Steps')).toBeOnTheScreen();
    expect(handlers.onIncrement).toHaveBeenCalledWith('3');
  });

  it('should render the actions page for the actions page', async () => {
    const {rendered, handlers} = renderPage({kind: 'actions', hasCounters: true});
    await rendered;

    await userEvent.press(screen.getByText('Configure'));

    expect(handlers.onOpenSettings).toHaveBeenCalledTimes(1);
  });
});
