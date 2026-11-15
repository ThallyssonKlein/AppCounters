import {parseStoredCounters} from '@utils/parseStoredCounters';
import {makeCounter} from '@test-utils/builders';

describe('parseStoredCounters', () => {
  it('should return the counters stored as JSON', () => {
    const counters = [makeCounter({id: '1'}), makeCounter({id: '2', value: 0})];

    expect(parseStoredCounters(JSON.stringify(counters))).toEqual(counters);
  });

  it('should throw a descriptive error when the text is not JSON', () => {
    expect(() => parseStoredCounters('{not json')).toThrow(
      '[parseStoredCounters] stored value is not valid JSON',
    );
  });

  it('should throw when the stored value is not a list', () => {
    expect(() => parseStoredCounters('{"id":"1"}')).toThrow(
      '[parseStoredCounters] stored value is not a list',
    );
  });

  it('should throw naming the position of an invalid counter', () => {
    const stored = JSON.stringify([makeCounter(), {id: '2', name: 'Steps'}]);

    expect(() => parseStoredCounters(stored)).toThrow(
      '[parseStoredCounters] invalid counter at position 1',
    );
  });

  it('should reject a counter whose value is not a finite number', () => {
    const stored = '[{"id":"1","name":"Water","value":"3"}]';

    expect(() => parseStoredCounters(stored)).toThrow(
      '[parseStoredCounters] invalid counter at position 0',
    );
  });
});
