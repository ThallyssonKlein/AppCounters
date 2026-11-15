import {useEffect, useState} from 'react';
import type {Dispatch, SetStateAction} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type {Counter} from '@app-types/Counter';
import {logger} from '@services/logger';
import {parseStoredCounters} from '@utils/parseStoredCounters';

const STORAGE_KEY = '@app_counters/counters';
const ERROR_LOAD_COUNTERS = "Couldn't load your counters.";
const ERROR_SAVE_COUNTERS = "Couldn't save your changes.";

interface PersistedCounters {
  counters: readonly Counter[];
  setCounters: Dispatch<SetStateAction<readonly Counter[]>>;
  isLoading: boolean;
  errorMessage?: string;
}

export function usePersistedCounters(): PersistedCounters {
  const [counters, setCounters] = useState<readonly Counter[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string>();
  const [saveError, setSaveError] = useState<string>();

  useEffect(() => {
    let isCurrent = true;

    const loadCounters = async () => {
      try {
        const storedText = await AsyncStorage.getItem(STORAGE_KEY);
        if (isCurrent && storedText) {
          setCounters(parseStoredCounters(storedText));
        }
      } catch (err: unknown) {
        logger.error('[usePersistedCounters] failed to load counters', err);
        if (isCurrent) setLoadError(ERROR_LOAD_COUNTERS);
      } finally {
        if (isCurrent) setIsLoading(false);
      }
    };

    loadCounters();
    return () => {
      isCurrent = false;
    };
  }, []);

  useEffect(() => {
    if (isLoading) return;

    let isCurrent = true;

    const saveCounters = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(counters));
        if (isCurrent) setSaveError(undefined);
      } catch (err: unknown) {
        logger.error('[usePersistedCounters] failed to save counters', err);
        if (isCurrent) setSaveError(ERROR_SAVE_COUNTERS);
      }
    };

    saveCounters();
    return () => {
      isCurrent = false;
    };
  }, [counters, isLoading]);

  return {
    counters,
    setCounters,
    isLoading,
    errorMessage: saveError ?? loadError,
  };
}
