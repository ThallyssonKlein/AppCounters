import {act, renderHook} from '@testing-library/react-native';
import {useScrollPageIndex} from '@hooks/useScrollPageIndex';
import {makeScrollEvent} from '@test-utils/builders';

describe('useScrollPageIndex', () => {
  it('should start on the first page', async () => {
    const {result} = await renderHook(() => useScrollPageIndex(200));

    expect(result.current.pageIndex).toBe(0);
  });

  it('should move to the page the scroll settled on', async () => {
    const {result} = await renderHook(() => useScrollPageIndex(200));

    await act(async () => result.current.handleScrollEnd(makeScrollEvent(410)));

    expect(result.current.pageIndex).toBe(2);
  });
});
