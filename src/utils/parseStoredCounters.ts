import type {Counter} from '@app-types/Counter';

export function parseStoredCounters(storedText: string): Counter[] {
  const parsed = parseJson(storedText);
  if (!Array.isArray(parsed)) {
    throw new Error('[parseStoredCounters] stored value is not a list');
  }

  const invalidIndex = parsed.findIndex(item => !isCounter(item));
  if (invalidIndex !== -1) {
    throw new Error(
      `[parseStoredCounters] invalid counter at position ${invalidIndex}`,
    );
  }

  return parsed as Counter[];
}

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    throw new Error('[parseStoredCounters] stored value is not valid JSON');
  }
}

function isCounter(value: unknown): value is Counter {
  if (typeof value !== 'object' || value === null) return false;

  const {id, name, value: counterValue} = value as Record<string, unknown>;

  return (
    typeof id === 'string' &&
    typeof name === 'string' &&
    typeof counterValue === 'number' &&
    Number.isFinite(counterValue)
  );
}
