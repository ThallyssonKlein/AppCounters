import type {Counter} from '@app-types/Counter';

export type WatchPage = Readonly<
  | {kind: 'counter'; counter: Counter}
  | {kind: 'actions'; hasCounters: boolean}
>;
