/**
 * Chrome stops the extension service worker when a fetch() response takes more than 30 seconds
 * to arrive, aborting the fetch: the page then never gets an answer. A call to an extension API
 * resets the worker's timers, so one is made at every interval while a BE API request is pending
 * (an AI annotation can take up to the backend's 170 s timeout).
 */
export const KEEPALIVE_INTERVAL_MS = 20_000;

/**
 * A request still pending after this long is no longer kept alive, so a request that never
 * settles cannot hold the worker forever. Above the backend's AI timeout (170 s).
 */
export const KEEPALIVE_MAX_MS = 200_000;

let pendingRequests = 0;
let keepaliveTimer: ReturnType<typeof setInterval> | null = null;

const ping = () => chrome.runtime.getPlatformInfo(() => undefined);

const release = () => {
  pendingRequests -= 1;
  if (pendingRequests === 0 && keepaliveTimer) {
    clearInterval(keepaliveTimer);
    keepaliveTimer = null;
  }
};

/**
 * Keeps the worker alive while the request is pending, for at most KEEPALIVE_MAX_MS; one timer
 * serves all the pending requests. Resolves or rejects as the request does.
 */
export const keepWorkerAlive = <T>(request$: Promise<T>): Promise<T> => {
  pendingRequests += 1;
  if (!keepaliveTimer) {
    keepaliveTimer = setInterval(ping, KEEPALIVE_INTERVAL_MS);
  }

  let released = false;
  const releaseOnce = () => {
    if (!released) {
      released = true;
      release();
    }
  };
  const giveUpTimer = setTimeout(releaseOnce, KEEPALIVE_MAX_MS);

  return request$.finally(() => {
    clearTimeout(giveUpTimer);
    releaseOnce();
  });
};
