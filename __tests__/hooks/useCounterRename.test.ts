import {act, renderHook} from '@testing-library/react-native';
import {useCounters} from '@context/CountersContext';
import {useCounterRename} from '@hooks/useCounterRename';
import {makeCounter, makeCountersContext} from '@test-utils/builders';

jest.mock('@context/CountersContext', () => ({useCounters: jest.fn()}));

describe('useCounterRename', () => {
  it('should start editing with the counter current name', async () => {
    jest.mocked(useCounters).mockReturnValue(makeCountersContext());
    const {result} = await renderHook(() => useCounterRename());

    await act(async () => result.current.startEditing(makeCounter()));

    expect(result.current.editingId).toBe('1');
    expect(result.current.editingName).toBe('Water');
  });

  it('should rename with the trimmed name and stop editing when confirmed', async () => {
    const context = makeCountersContext();
    jest.mocked(useCounters).mockReturnValue(context);
    const {result} = await renderHook(() => useCounterRename());
    await act(async () => result.current.startEditing(makeCounter()));
    await act(async () => result.current.setEditingName('  Coffee '));

    await act(async () => result.current.confirmEditing());

    expect(context.renameCounter).toHaveBeenCalledWith('1', 'Coffee');
    expect(result.current.editingId).toBeUndefined();
  });

  it('should keep the old name when the new one is blank', async () => {
    const context = makeCountersContext();
    jest.mocked(useCounters).mockReturnValue(context);
    const {result} = await renderHook(() => useCounterRename());
    await act(async () => result.current.startEditing(makeCounter()));
    await act(async () => result.current.setEditingName('   '));

    await act(async () => result.current.confirmEditing());

    expect(context.renameCounter).not.toHaveBeenCalled();
    expect(result.current.editingId).toBeUndefined();
  });

  it('should do nothing when confirming without having started editing', async () => {
    const context = makeCountersContext();
    jest.mocked(useCounters).mockReturnValue(context);
    const {result} = await renderHook(() => useCounterRename());

    await act(async () => result.current.confirmEditing());

    expect(context.renameCounter).not.toHaveBeenCalled();
  });
});
