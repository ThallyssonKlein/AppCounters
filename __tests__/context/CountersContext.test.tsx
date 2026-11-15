import React from 'react';
import type {ReactNode} from 'react';
import {act, renderHook, waitFor} from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {CountersProvider, useCounters} from '@context/CountersContext';
import type {Counter} from '@app-types/Counter';
import {makeCounter} from '@test-utils/builders';

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
}));
jest.mock('@services/logger', () => ({
  logger: {info: jest.fn(), warn: jest.fn(), error: jest.fn()},
}));

function CountersWrapper({children}: {children: ReactNode}) {
  return <CountersProvider>{children}</CountersProvider>;
}

async function renderCounters(storedCounters: Counter[] = []) {
  jest
    .mocked(AsyncStorage.getItem)
    .mockResolvedValue(JSON.stringify(storedCounters));
  jest.mocked(AsyncStorage.setItem).mockResolvedValue(undefined);
  const rendered = await renderHook(() => useCounters(), {
    wrapper: CountersWrapper,
  });
  await waitFor(() => expect(rendered.result.current.isLoading).toBe(false));

  return rendered;
}

describe('CountersContext', () => {
  afterEach(() => jest.clearAllMocks());

  it('should expose the stored counters', async () => {
    const {result} = await renderCounters([makeCounter()]);

    expect(result.current.counters).toEqual([makeCounter()]);
  });

  it('should expose the storage error message', async () => {
    jest.mocked(AsyncStorage.getItem).mockRejectedValue(new Error('disk'));
    const {result} = await renderHook(() => useCounters(), {
      wrapper: CountersWrapper,
    });

    await waitFor(() =>
      expect(result.current.errorMessage).toBe("Couldn't load your counters."),
    );
  });

  it('should add a counter starting at zero', async () => {
    const {result} = await renderCounters();

    await act(async () => result.current.addCounter('Steps'));

    expect(result.current.counters).toHaveLength(1);
    expect(result.current.counters[0]).toMatchObject({name: 'Steps', value: 0});
  });

  it('should remove a counter', async () => {
    const {result} = await renderCounters([makeCounter()]);

    await act(async () => result.current.removeCounter('1'));

    expect(result.current.counters).toEqual([]);
  });

  it('should rename a counter', async () => {
    const {result} = await renderCounters([makeCounter()]);

    await act(async () => result.current.renameCounter('1', 'Coffee'));

    expect(result.current.counters[0].name).toBe('Coffee');
  });

  it('should increment a counter', async () => {
    const {result} = await renderCounters([makeCounter({value: 3})]);

    await act(async () => result.current.increment('1'));

    expect(result.current.counters[0].value).toBe(4);
  });

  it('should not let a counter go below zero', async () => {
    const {result} = await renderCounters([makeCounter({value: 0})]);

    await act(async () => result.current.decrement('1'));

    expect(result.current.counters[0].value).toBe(0);
  });

  it('should decrement a counter above zero', async () => {
    const {result} = await renderCounters([makeCounter({value: 2})]);

    await act(async () => result.current.decrement('1'));

    expect(result.current.counters[0].value).toBe(1);
  });

  it('should only change the targeted counter', async () => {
    const {result} = await renderCounters([
      makeCounter({id: '1', name: 'Water', value: 1}),
      makeCounter({id: '2', name: 'Steps', value: 1}),
    ]);

    await act(async () => result.current.increment('1'));
    await act(async () => result.current.decrement('1'));
    await act(async () => result.current.decrement('1'));
    await act(async () => result.current.renameCounter('1', 'Coffee'));

    expect(result.current.counters).toEqual([
      makeCounter({id: '1', name: 'Coffee', value: 0}),
      makeCounter({id: '2', name: 'Steps', value: 1}),
    ]);
  });

  it('should reset every counter to zero', async () => {
    const {result} = await renderCounters([
      makeCounter({id: '1', value: 5}),
      makeCounter({id: '2', value: 7}),
    ]);

    await act(async () => result.current.resetAll());

    expect(result.current.counters.map(counter => counter.value)).toEqual([
      0, 0,
    ]);
  });

  it('should throw a descriptive error when used outside the provider', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => undefined);

    await expect(renderHook(() => useCounters())).rejects.toThrow(
      '[useCounters] must be used within a CountersProvider',
    );
  });
});
