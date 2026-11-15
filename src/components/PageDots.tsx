import React from 'react';
import {StyleSheet, useWindowDimensions, View} from 'react-native';
import {theme} from '@theme/theme';

interface PageDotsProps {
  count: number;
  activeIndex: number;
}

export function PageDots({count, activeIndex}: PageDotsProps) {
  const {height} = useWindowDimensions();
  const bottomOffset = Math.round(height * theme.layout.watchDotsBottomRatio);
  const dotIndexes = [...Array(count).keys()];

  return (
    <View style={[styles.dots, {bottom: bottomOffset}]}>
      {dotIndexes.map(index => (
        <View
          key={index}
          testID={index === activeIndex ? 'active-page-dot' : 'page-dot'}
          style={[styles.dot, index === activeIndex && styles.dotActive]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  dots: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: theme.spacing.xs,
  },
  dot: {
    width: theme.size.pageDot,
    height: theme.size.pageDot,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.watchInactiveDot,
  },
  dotActive: {
    backgroundColor: theme.colors.white,
  },
});
