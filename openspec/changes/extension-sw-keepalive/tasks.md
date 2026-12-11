## 1. Worker keepalive

- [x] 1.1 `helpers/keepWorkerAlive.ts`: shared 20 s interval calling `chrome.runtime.getPlatformInfo()` while at least one request is pending (design D1)
- [x] 1.2 Cap of 200 s per request (design D2)
- [x] 1.3 `doCrossMessageRequest.ts`: every relayed request goes through `keepWorkerAlive`
- [x] 1.4 Specs: a call every interval while pending; stop on resolve and on reject; stop at the cap; one timer for concurrent requests; settles as the request does; `doCrossMessageRequest` keeps a pending request alive and answers it when it settles

## 2. Page timeout

- [x] 2.1 `cross-message.ts`: reject after 210 s without an answer, with a 504; clear the timer when the answer arrives; ignore a late answer (design D3)
- [x] 2.2 Specs: resolve and reject with the extension's answer; 504 after the timeout; no pending timer after an answer; a late answer is ignored

## 3. Verification

- [x] 3.1 Browser, service worker DevTools closed: a semantic annotation of more than 30 s reaches the page (64 s and 108 s observed), a comment still answers in a few seconds
