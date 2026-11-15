import {renderHook} from '@testing-library/react-native';
import {useWindowDimensions} from 'react-native';
import {useWatchInset} from '@hooks/useWatchInset';

jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({
  __esModule: true,
  default: jest.fn(),
}));

describe('useWatchInset', () => {
  it('should return a share of the window width rounded to whole pixels', async () => {
    jest
      .mocked(useWindowDimensions)
      .mockReturnValue({width: 201, height: 200, scale: 1, fontScale: 1});

    const {result} = await renderHook(() => useWatchInset());

    expect(result.current).toBe(30);
  });
});
