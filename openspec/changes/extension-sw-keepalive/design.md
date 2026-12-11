## Context

In the extension the content script relays each model call to the background service worker (`CrossMessage` on the page, `doCrossMessageRequest` in the worker). The worker runs the networking layer, then sends the answer back to the tab with `chrome.tabs.sendMessage`. The page keeps a handler per `messageId` until the answer arrives.

Chrome's service worker lifecycle for extensions stops the worker when it has been idle for 30 seconds, when a single event or API call takes longer than 5 minutes, and **when a `fetch()` response takes more than 30 seconds to arrive**. Receiving an event or calling an extension API resets these timers.

Observed on 2026-12-11 with a semantic annotation through an OpenRouter key, with reasoning on:

- Before this change: the backend took 56 seconds. nginx logged `499` after about 43 seconds, the backend finished 13 seconds later, and the page stayed pending with no toast.
- With the keepalive: calls of 108 seconds and 64 seconds returned `200` and the proposals reached the page. Short calls (a comment) were unchanged.
- A 90-second request made outside the extension (from Windows and from WSL) completed normally: the network and nginx were not the cause.

## Goals / Non-Goals

**Goals:**

- A relayed request that the backend answers within its own limits reaches the page, however long it takes.
- A relayed request that gets no answer ends with an error on the page, never with an endless spinner.

**Non-Goals:**

- Changing the backend's timeouts.
- Moving long requests out of the service worker.

## Decisions

### D1. Keep the worker alive while a request is pending

`keepWorkerAlive(request$)` wraps every relayed request. One interval, shared by all pending requests, calls `chrome.runtime.getPlatformInfo()` every 20 seconds, below the 30-second limit. The interval stops when the last pending request settles.

`getPlatformInfo` is used because it needs no permission, has no side effect and answers at once.

### D2. A cap on the keepalive

Each request is kept alive for at most 200 seconds. That is above the backend's AI timeout (170 seconds), so a legitimate answer always arrives first. A request that never settles (a fetch that hangs, axios without a timeout) is released after the cap, and Chrome manages the worker as usual.

### D3. A timeout on the page

`CrossMessage` rejects a request after 210 seconds without an answer, with `{response: {status: 504, data: {message}}}`. This covers any case where the worker stops without answering, whatever the cause. 504 is the status a gateway returns when the server behind it does not answer in time, which is the role the worker plays here. `getAiErrorCode` already maps 504 to `provider_timeout`. Other callers treat it like any HTTP error.

The three limits are ordered so that each layer gives up after the one below it: backend 170 seconds, then worker keepalive 200 seconds, then page 210 seconds.

### Alternatives considered

- **Offscreen document.** Run the long requests from an offscreen document, which is not subject to the service worker's limits. It is more robust, but it adds a document, a messaging hop and the `offscreen` permission. It stays available if Chrome ever changes the behaviour D1 relies on.
- **Asynchronous annotate.** The backend answers at once with a job id and the client polls. It removes long requests altogether, but it changes the backend and the client together.
- **Page timeout alone.** It turns the endless spinner into an error, but the answer is still lost: Chrome aborts the fetch at 30 seconds whatever the page does.

## Risks / Trade-offs

- **Chrome behaviour.** That extension API calls reset the worker's timers is documented since Chrome 110. That this also covers the 30-second fetch rule is verified (Chrome 158), not documented. If a later Chrome changes it, long requests fail again. D3 then still shows an error instead of a spinner, and the offscreen document is the next step.
- **Chrome Web Store.** Keeping a worker alive with no purpose is discouraged. Here it lasts only while a request is pending, and at most 200 seconds.
- **Longer requests now reach the proxies.** Before this change, requests longer than 30 seconds died in the browser. Now they reach the server's proxies, whose read timeouts must stay above 210 seconds (the deployment templates use 300 seconds and 3600 seconds).
- **Testing.** An open DevTools session on the service worker keeps it alive (Chrome 118 and later). Any manual check of this behaviour must run with the service worker's DevTools closed, or it proves nothing. The page's DevTools are not affected.
