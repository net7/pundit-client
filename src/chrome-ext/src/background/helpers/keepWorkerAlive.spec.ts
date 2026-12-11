import type * as KeepWorkerAliveModule from './keepWorkerAlive';

/** A request the test settles by hand. */
const deferred = () => {
  let resolve!: (value?: unknown) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
};

describe('keepWorkerAlive', () => {
  const getPlatformInfo = jest.fn();
  let KEEPALIVE_INTERVAL_MS: number;
  let KEEPALIVE_MAX_MS: number;
  let keepWorkerAlive: typeof KeepWorkerAliveModule.keepWorkerAlive;

  beforeEach(async () => {
    jest.useFakeTimers();
    jest.clearAllMocks();
    (globalThis as any).chrome = { runtime: { getPlatformInfo } };
    // the pending requests and the timer are module state: each test starts from a fresh worker
    await jest.isolateModulesAsync(async () => {
      ({ KEEPALIVE_INTERVAL_MS, KEEPALIVE_MAX_MS, keepWorkerAlive } = await import('./keepWorkerAlive'));
    });
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('calls an extension API at every interval while the request is pending', () => {
    keepWorkerAlive(deferred().promise);

    jest.advanceTimersByTime(KEEPALIVE_INTERVAL_MS - 1);
    expect(getPlatformInfo).not.toHaveBeenCalled();

    jest.advanceTimersByTime(1);
    expect(getPlatformInfo).toHaveBeenCalledTimes(1);

    jest.advanceTimersByTime(KEEPALIVE_INTERVAL_MS * 2);
    expect(getPlatformInfo).toHaveBeenCalledTimes(3);
  });

  it('stops once the request resolves', async () => {
    const request = deferred();
    keepWorkerAlive(request.promise);

    request.resolve('ok');
    await jest.advanceTimersByTimeAsync(KEEPALIVE_INTERVAL_MS * 3);

    expect(getPlatformInfo).not.toHaveBeenCalled();
  });

  it('stops once the request rejects', async () => {
    const request = deferred();
    keepWorkerAlive(request.promise).catch(() => undefined);

    request.reject(new Error('network'));
    await jest.advanceTimersByTimeAsync(KEEPALIVE_INTERVAL_MS * 3);

    expect(getPlatformInfo).not.toHaveBeenCalled();
  });

  it('gives up on a request that never settles after the maximum time', () => {
    keepWorkerAlive(deferred().promise);

    jest.advanceTimersByTime(KEEPALIVE_MAX_MS);
    const calls = getPlatformInfo.mock.calls.length;
    jest.advanceTimersByTime(KEEPALIVE_INTERVAL_MS * 5);

    expect(getPlatformInfo).toHaveBeenCalledTimes(calls);
  });

  it('keeps one timer for concurrent requests, until the last one settles', async () => {
    const first = deferred();
    const second = deferred();
    keepWorkerAlive(first.promise);
    keepWorkerAlive(second.promise);

    await jest.advanceTimersByTimeAsync(KEEPALIVE_INTERVAL_MS);
    expect(getPlatformInfo).toHaveBeenCalledTimes(1);

    first.resolve();
    await jest.advanceTimersByTimeAsync(KEEPALIVE_INTERVAL_MS);
    expect(getPlatformInfo).toHaveBeenCalledTimes(2);

    second.resolve();
    await jest.advanceTimersByTimeAsync(KEEPALIVE_INTERVAL_MS * 3);
    expect(getPlatformInfo).toHaveBeenCalledTimes(2);
  });

  it('settles as the request does', async () => {
    await expect(keepWorkerAlive(Promise.resolve('answer'))).resolves.toBe('answer');
    await expect(keepWorkerAlive(Promise.reject(new Error('boom')))).rejects.toThrow('boom');
  });
});
