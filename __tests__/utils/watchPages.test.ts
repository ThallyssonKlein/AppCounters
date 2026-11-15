import {buildWatchPages, getWatchPageKey} from '@utils/watchPages';
import {makeCounter} from '@test-utils/builders';

describe('watchPages', () => {
  it('should build one page per counter followed by the actions page', () => {
    const counters = [makeCounter({id: '1'}), makeCounter({id: '2'})];

    const pages = buildWatchPages(counters);

    expect(pages).toEqual([
      {kind: 'counter', counter: counters[0]},
      {kind: 'counter', counter: counters[1]},
      {kind: 'actions', hasCounters: true},
    ]);
  });

  it('should build only the actions page when there are no counters', () => {
    expect(buildWatchPages([])).toEqual([
      {kind: 'actions', hasCounters: false},
    ]);
  });

  it('should key a counter page by the counter id', () => {
    const page = buildWatchPages([makeCounter({id: '7'})])[0];

    expect(getWatchPageKey(page)).toBe('7');
  });

  it('should give the actions page a stable key', () => {
    const page = buildWatchPages([])[0];

    expect(getWatchPageKey(page)).toBe('actions-page');
  });
});
