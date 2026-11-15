import {useWindowDimensions} from 'react-native';
import {theme} from '@theme/theme';

export function useWatchInset(): number {
  const {width} = useWindowDimensions();

  return Math.round(width * theme.layout.watchInsetRatio);
}
