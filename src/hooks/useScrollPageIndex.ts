import {useState} from 'react';
import type {NativeScrollEvent, NativeSyntheticEvent} from 'react-native';

interface ScrollPageIndex {
  pageIndex: number;
  handleScrollEnd: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
}

export function useScrollPageIndex(pageWidth: number): ScrollPageIndex {
  const [pageIndex, setPageIndex] = useState(0);

  const handleScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    setPageIndex(Math.round(event.nativeEvent.contentOffset.x / pageWidth));
  };

  return {pageIndex, handleScrollEnd};
}
