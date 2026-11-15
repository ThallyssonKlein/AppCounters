import type {Counter} from '@app-types/Counter';
import type {WatchPage} from '@app-types/WatchPage';

const ACTIONS_PAGE_KEY = 'actions-page';

export function buildWatchPages(counters: readonly Counter[]): readonly WatchPage[] {
  const counterPages = counters.map(
    (counter): WatchPage => ({kind: 'counter', counter}),
  );

  return [...counterPages, {kind: 'actions', hasCounters: counters.length > 0}];
}

export function getWatchPageKey(page: WatchPage): string {
  if (page.kind === 'counter') return page.counter.id;

  return ACTIONS_PAGE_KEY;
}
