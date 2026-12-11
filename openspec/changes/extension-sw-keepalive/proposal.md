## Why

In the extension every BE API request goes through the background service worker (`doCrossMessageRequest`), and the page waits for its answer. Chrome stops an extension service worker when a `fetch()` response takes more than 30 seconds to arrive. The fetch is aborted, no answer is sent back, and the page waits forever: the request stays pending, with no error.

An AI annotation can take longer than 30 seconds: a semantic annotation on a whole page, a slow provider, or a model that reasons before answering. The backend allows up to 170 seconds (`AI_ANNOTATE_TIMEOUT`) and nginx logged `499` (client closed the request) after about 43 seconds. It happened in production too. The backend still finished the work and the provider still billed it, but nobody received the answer.

## What Changes

- While at least one request is pending, the background service worker calls a light extension API (`chrome.runtime.getPlatformInfo()`) every 20 seconds, which resets its timers. Each request is kept alive for at most 200 seconds, so a request that never settles cannot hold the worker forever.
- The page waits at most 210 seconds for the extension's answer. After that it rejects the request with an HTTP 504. The AI flow already shows a 504 as the provider timeout error, so the user gets an error instead of a spinner. An answer that arrives after the timeout is ignored.
- Requests shorter than 20 seconds are not affected: the first keepalive call happens after 20 seconds.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `in-repo-communication-layer`: requests relayed through the extension's background service worker survive responses longer than 30 seconds, and the page stops waiting for an answer after a fixed time.

## Impact

- Chrome extension background: `helpers/keepWorkerAlive.ts` (new), `helpers/doCrossMessageRequest.ts`.
- Page side of the relay: `src/common/cross-message.ts`.
- No new permission: `chrome.runtime.getPlatformInfo()` needs none.
- The embed bundle and the extension's own PDF viewer page call the backend directly and are not affected.
- Out of scope: the backend, and moving long requests out of the service worker (offscreen document or an asynchronous annotate call; see design).
