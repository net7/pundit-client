## ADDED Requirements

### Requirement: Relayed requests survive long responses
While a request relayed to the chrome-extension background service worker is pending, the worker SHALL call an extension API at an interval shorter than 30 seconds, so that Chrome does not stop the worker and abort the request. One interval SHALL serve all pending requests and SHALL stop when none is pending. Each request SHALL be kept alive for at most 200 seconds.

#### Scenario: Request longer than 30 seconds
- **WHEN** the page asks for an AI annotation and the backend answers after 60 seconds
- **THEN** the worker stays alive until the answer arrives
- **AND** the page receives the answer

#### Scenario: No pending request
- **WHEN** the last pending request settles
- **THEN** the worker stops calling the extension API

#### Scenario: Request that never settles
- **WHEN** a request is still pending after 200 seconds
- **THEN** the worker stops keeping itself alive for that request

### Requirement: Page timeout on relayed requests
The page SHALL wait at most 210 seconds for the extension's answer to a relayed request. When no answer arrives in time, the page SHALL reject the request with an error shaped as an HTTP 504 response, and SHALL ignore an answer that arrives later.

#### Scenario: The worker stops without answering
- **WHEN** a relayed request gets no answer for 210 seconds
- **THEN** the request is rejected with `{response: {status: 504}}`
- **AND** the AI flow shows its provider timeout error instead of a pending state

#### Scenario: Late answer
- **WHEN** the answer to a request arrives after its timeout
- **THEN** the page ignores it
