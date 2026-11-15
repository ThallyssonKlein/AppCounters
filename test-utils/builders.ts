import type {NativeScrollEvent, NativeSyntheticEvent} from 'react-native';
import type {Counter} from '@app-types/Counter';
import type {CountersContextValue} from '@context/CountersContext';
import type {HomeScreenProps, SettingsScreenProps} from '@navigation/types';

export function makeCounter(overrides?: Partial<Counter>): Counter {
  return {id: '1', name: 'Water', value: 3, ...overrides};
}

export function makeCountersContext(
  overrides?: Partial<CountersContextValue>,
): CountersContextValue {
  return {
    counters: [],
    isLoading: false,
    addCounter: jest.fn(),
    removeCounter: jest.fn(),
    renameCounter: jest.fn(),
    increment: jest.fn(),
    decrement: jest.fn(),
    resetAll: jest.fn(),
    ...overrides,
  };
}

export function makeHomeProps(): HomeScreenProps {
  return {navigation: {navigate: jest.fn()}} as unknown as HomeScreenProps;
}

export function makeSettingsProps(): SettingsScreenProps {
  return {navigation: {goBack: jest.fn()}} as unknown as SettingsScreenProps;
}

export function makeScrollEvent(
  offsetX: number,
): NativeSyntheticEvent<NativeScrollEvent> {
  return {
    nativeEvent: {contentOffset: {x: offsetX}},
  } as unknown as NativeSyntheticEvent<NativeScrollEvent>;
}
