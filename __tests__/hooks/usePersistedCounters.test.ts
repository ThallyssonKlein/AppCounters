import {act, renderHook, waitFor} from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {usePersistedCounters} from '@hooks/usePersistedCounters';
import type {Counter} from '@app-types/Counter';
import {makeCounter} from '@test-utils/builders';

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
}));
jest.mock('@services/logger', () => ({
  logger: {info: jest.fn(), warn: jest.fn(), error: jest.fn()},
}));

const STORAGE_KEY = '@app_counters/counters';
const LOAD_ERROR = "Couldn't load your counters.";
const SAVE_ERROR = "Couldn't save your changes.";

async function renderPersistedCounters(rawStoredValue: string | null) {
  jest.mocked(AsyncStorage.getItem).mockResolvedValue(rawStoredValue);
  jest.mocked(AsyncStorage.setItem).mockResolvedValue(undefined);
  const rendered = await renderHook(() => usePersistedCounters());
  await waitFor(() => expect(rendered.result.current.isLoading).toBe(false));

  return rendered;
}

function renderStoredCounters(storedCounters: Counter[]) {
  return renderPersistedCounters(JSON.stringify(storedCounters));
}

describe('usePersistedCounters', () => {
  afterEach(() => jest.clearAllMocks());

  it('should load the stored counters on mount', async () => {
    const {result} = await renderStoredCounters([makeCounter()]);

    expect(result.current.counters).toEqual([makeCounter()]);
    expect(result.current.errorMessage).toBeUndefined();
  });

  it('should start empty when nothing is stored', async () => {
    const {result} = await renderPersistedCounters(null);

    expect(result.current.counters).toEqual([]);
  });

  it('should expose a friendly error when the stored data is corrupted', async () => {
    const {result} = await renderPersistedCounters('{not json');

    expect(result.current.counters).toEqual([]);
    expect(result.current.errorMessage).toBe(LOAD_ERROR);
  });

  it('should expose a friendly error when the stored counters have the wrong shape', async () => {
    const {result} = await renderPersistedCounters('[{"id":"1"}]');

    expect(result.current.errorMessage).toBe(LOAD_ERROR);
  });

  it('should expose a friendly error when reading the storage fails', async () => {
    jest.mocked(AsyncStorage.getItem).mockRejectedValue(new Error('disk'));
    const {result} = await renderHook(() => usePersistedCounters());
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.errorMessage).toBe(LOAD_ERROR);
  });

  it('should persist counters after they change', async () => {
    const {result} = await renderStoredCounters([makeCounter()]);

    await act(async () => result.current.setCounters([makeCounter({value: 4})]));

    await waitFor(() =>
      expect(AsyncStorage.setItem).toHaveBeenLastCalledWith(
        STORAGE_KEY,
        JSON.stringify([makeCounter({value: 4})]),
      ),
    );
  });

  it('should expose a friendly error when saving fails', async () => {
    const {result} = await renderStoredCounters([makeCounter()]);
    jest.mocked(AsyncStorage.setItem).mockRejectedValue(new Error('full'));

    await act(async () => result.current.setCounters([makeCounter({value: 4})]));

    await waitFor(() => expect(result.current.errorMessage).toBe(SAVE_ERROR));
  });

  it('should clear the save error once saving works again', async () => {
    const {result} = await renderStoredCounters([makeCounter()]);
    jest.mocked(AsyncStorage.setItem).mockRejectedValueOnce(new Error('full'));
    await act(async () => result.current.setCounters([makeCounter({value: 4})]));
    await waitFor(() => expect(result.current.errorMessage).toBe(SAVE_ERROR));

    await act(async () => result.current.setCounters([makeCounter({value: 5})]));

    await waitFor(() => expect(result.current.errorMessage).toBeUndefined());
  });

  it('should ignore a stored value that arrives after unmount', async () => {
    let resolveGetItem: (value: string | null) => void = () => undefined;
    jest.mocked(AsyncStorage.getItem).mockReturnValue(
      new Promise<string | null>(resolve => {
        resolveGetItem = resolve;
      }),
    );
    const {unmount} = await renderHook(() => usePersistedCounters());

    await unmount();
    await act(async () => resolveGetItem(JSON.stringify([makeCounter()])));

    expect(AsyncStorage.setItem).not.toHaveBeenCalled();
  });

  it('should ignore a load failure that happens after unmount', async () => {
    let rejectGetItem: (reason: Error) => void = () => undefined;
    jest.mocked(AsyncStorage.getItem).mockReturnValue(
      new Promise<string | null>((_resolve, reject) => {
        rejectGetItem = reject;
      }),
    );
    const {unmount} = await renderHook(() => usePersistedCounters());

    await unmount();
    await act(async () => rejectGetItem(new Error('late failure')));

    expect(AsyncStorage.setItem).not.toHaveBeenCalled();
  });
});
