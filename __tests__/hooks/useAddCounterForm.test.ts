import {act, renderHook} from '@testing-library/react-native';
import {useCounters} from '@context/CountersContext';
import {useAddCounterForm} from '@hooks/useAddCounterForm';
import {makeCountersContext} from '@test-utils/builders';

jest.mock('@context/CountersContext', () => ({useCounters: jest.fn()}));

describe('useAddCounterForm', () => {
  it('should add a trimmed counter and clear the name', async () => {
    const context = makeCountersContext();
    jest.mocked(useCounters).mockReturnValue(context);
    const {result} = await renderHook(() => useAddCounterForm());

    await act(async () => result.current.setNewName('  Water  '));
    await act(async () => result.current.submitNewCounter());

    expect(context.addCounter).toHaveBeenCalledWith('Water');
    expect(result.current.newName).toBe('');
  });

  it('should ignore a blank name', async () => {
    const context = makeCountersContext();
    jest.mocked(useCounters).mockReturnValue(context);
    const {result} = await renderHook(() => useAddCounterForm());

    await act(async () => result.current.setNewName('   '));
    await act(async () => result.current.submitNewCounter());

    expect(context.addCounter).not.toHaveBeenCalled();
  });
});
