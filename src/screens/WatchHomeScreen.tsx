import React from 'react';
import {FlatList, StyleSheet, useWindowDimensions, View} from 'react-native';
import {useCounters} from '@context/CountersContext';
import {useScrollPageIndex} from '@hooks/useScrollPageIndex';
import {ErrorBanner} from '@components/ErrorBanner';
import {PageDots} from '@components/PageDots';
import {WatchPageItem} from '@components/WatchPageItem';
import {ROUTES} from '@navigation/routes';
import type {HomeScreenProps} from '@navigation/types';
import {confirmDestructiveAction} from '@services/confirmDialog';
import type {WatchPage} from '@app-types/WatchPage';
import {theme} from '@theme/theme';
import {buildWatchPages, getWatchPageKey} from '@utils/watchPages';

export function WatchHomeScreen({navigation}: HomeScreenProps) {
  const {counters, errorMessage, increment, decrement, resetAll} =
    useCounters();
  const {width} = useWindowDimensions();
  const {pageIndex, handleScrollEnd} = useScrollPageIndex(width);
  const pages = buildWatchPages(counters);

  const handleOpenSettings = () => navigation.navigate(ROUTES.settings);
  const handleResetAll = () =>
    confirmDestructiveAction({
      title: 'Reset all?',
      message: 'All counters go back to 0.',
      confirmLabel: 'Reset',
      onConfirm: resetAll,
    });

  const renderPage = ({item}: {item: WatchPage}) => (
    <WatchPageItem
      page={item}
      onIncrement={increment}
      onDecrement={decrement}
      onOpenSettings={handleOpenSettings}
      onResetAll={handleResetAll}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={pages}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScrollEnd}
        keyExtractor={getWatchPageKey}
        renderItem={renderPage}
      />
      {errorMessage && (
        <View style={styles.errorBanner}>
          <ErrorBanner message={errorMessage} />
        </View>
      )}
      {pages.length > 1 && (
        <PageDots count={pages.length} activeIndex={pageIndex} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.black,
  },
  errorBanner: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
});
