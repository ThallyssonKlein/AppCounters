import React, {createContext, useCallback, useContext, useMemo} from 'react';
import type {ReactNode} from 'react';
import type {Counter} from '@app-types/Counter';
import {usePersistedCounters} from '@hooks/usePersistedCounters';

export type CountersContextValue = Readonly<{
  counters: readonly Counter[];
  isLoading: boolean;
  errorMessage?: string;
  addCounter: (name: string) => void;
  removeCounter: (id: string) => void;
  renameCounter: (id: string, name: string) => void;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  resetAll: () => void;
}>;

const CountersContext = createContext<CountersContextValue | undefined>(
  undefined,
);

export function CountersProvider({children}: {children: ReactNode}) {
  const {counters, setCounters, isLoading, errorMessage} =
    usePersistedCounters();

  const addCounter = useCallback(
    (name: string) => {
      setCounters(previous => [
        ...previous,
        {id: Date.now().toString(), name, value: 0},
      ]);
    },
    [setCounters],
  );

  const removeCounter = useCallback(
    (id: string) => {
      setCounters(previous => previous.filter(counter => counter.id !== id));
    },
    [setCounters],
  );

  const renameCounter = useCallback(
    (id: string, name: string) => {
      setCounters(previous =>
        previous.map(counter =>
          counter.id === id ? {...counter, name} : counter,
        ),
      );
    },
    [setCounters],
  );

  const increment = useCallback(
    (id: string) => {
      setCounters(previous =>
        previous.map(counter =>
          counter.id === id ? {...counter, value: counter.value + 1} : counter,
        ),
      );
    },
    [setCounters],
  );

  const decrement = useCallback(
    (id: string) => {
      setCounters(previous =>
        previous.map(counter =>
          counter.id === id
            ? {...counter, value: Math.max(0, counter.value - 1)}
            : counter,
        ),
      );
    },
    [setCounters],
  );

  const resetAll = useCallback(() => {
    setCounters(previous => previous.map(counter => ({...counter, value: 0})));
  }, [setCounters]);

  const value = useMemo(
    () => ({
      counters,
      isLoading,
      errorMessage,
      addCounter,
      removeCounter,
      renameCounter,
      increment,
      decrement,
      resetAll,
    }),
    [
      counters,
      isLoading,
      errorMessage,
      addCounter,
      removeCounter,
      renameCounter,
      increment,
      decrement,
      resetAll,
    ],
  );

  return (
    <CountersContext.Provider value={value}>
      {children}
    </CountersContext.Provider>
  );
}

export function useCounters() {
  const context = useContext(CountersContext);
  if (!context) {
    throw new Error('[useCounters] must be used within a CountersProvider');
  }

  return context;
}
