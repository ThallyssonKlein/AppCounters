import {logger} from '@services/logger';

describe('logger', () => {
  afterEach(() => jest.restoreAllMocks());

  it('should forward info messages to the console', () => {
    const info = jest.spyOn(console, 'info').mockImplementation(() => undefined);

    logger.info('[Test] hello');

    expect(info).toHaveBeenCalledWith('[Test] hello');
  });

  it('should forward warnings to the console', () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);

    logger.warn('[Test] careful');

    expect(warn).toHaveBeenCalledWith('[Test] careful');
  });

  it('should forward errors together with the error object', () => {
    const error = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    const failure = new Error('boom');

    logger.error('[Test] failed', failure);

    expect(error).toHaveBeenCalledWith('[Test] failed', failure);
  });
});
