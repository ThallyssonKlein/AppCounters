import {renderHook} from '@testing-library/react-native';
import {useWindowDimensions} from 'react-native';
import {useIsWatch} from '@hooks/useIsWatch';

jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({
  __esModule: true,
  default: jest.fn(),
}));

function mockWindowWidth(width: number) {
  jest
    .mocked(useWindowDimensions)
    .mockReturnValue({width, height: 400, scale: 1, fontScale: 1});
}

describe('useIsWatch', () => {
  it('should be true for a window narrower than a phone', async () => {
    mockWindowWidth(280);

    const {result} = await renderHook(() => useIsWatch());

    expect(result.current).toBe(true);
  });

  it('should be false for a phone-sized window', async () => {
    mockWindowWidth(360);

    const {result} = await renderHook(() => useIsWatch());

    expect(result.current).toBe(false);
  });

  it('should be false exactly at the watch width limit', async () => {
    mockWindowWidth(300);

    const {result} = await renderHook(() => useIsWatch());

    expect(result.current).toBe(false);
  });
});
