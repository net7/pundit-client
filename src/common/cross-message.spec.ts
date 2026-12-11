import { CROSS_MESSAGE_TIMEOUT_MS, CrossMessage } from './cross-message';
import { CommonEventType } from './types';

jest.mock('../environments/environment', () => ({ environment: { chromeExt: true } }));

class Model {
  @CrossMessage('test.request')
  static request(...args: unknown[]): Promise<unknown> {
    return Promise.resolve(args);
  }
}

/** Sends a request and returns it with the messageId the page gave it. */
const sendRequest = () => {
  let messageId = '';
  const listener = ((ev: CustomEvent) => {
    messageId = ev.detail.messageId;
  }) as EventListener;
  addEventListener(CommonEventType.CrossMsgRequest, listener);
  const request$ = Model.request('arg');
  removeEventListener(CommonEventType.CrossMsgRequest, listener);
  return { request$, messageId };
};

const answer = (detail: unknown) => dispatchEvent(
  new CustomEvent(CommonEventType.CrossMsgResponse, { detail })
);

describe('CrossMessage', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('resolves with the response of the extension', async () => {
    const { request$, messageId } = sendRequest();

    answer({ messageId, response: { status: 200, data: 'ok' } });

    await expect(request$).resolves.toEqual({ status: 200, data: 'ok' });
  });

  it('rejects with the error of the extension', async () => {
    const { request$, messageId } = sendRequest();

    answer({ messageId, error: { response: { status: 500, data: {} } } });

    await expect(request$).rejects.toEqual({ response: { status: 500, data: {} } });
  });

  /**
   * The worker relaying the request can stop without answering: the page then gets a gateway
   * timeout, shown as an error, instead of waiting forever.
   */
  it('rejects with a gateway timeout when the extension does not answer in time', async () => {
    const { request$ } = sendRequest();
    const rejected = expect(request$).rejects.toMatchObject({ response: { status: 504 } });

    jest.advanceTimersByTime(CROSS_MESSAGE_TIMEOUT_MS);

    await rejected;
  });

  it('does not time out a request the extension answered', async () => {
    const { request$, messageId } = sendRequest();
    answer({ messageId, response: 'ok' });
    await expect(request$).resolves.toBe('ok');

    expect(jest.getTimerCount()).toBe(0);
  });

  it('ignores an answer that arrives after the timeout', async () => {
    const { request$, messageId } = sendRequest();
    jest.advanceTimersByTime(CROSS_MESSAGE_TIMEOUT_MS);
    await expect(request$).rejects.toMatchObject({ response: { status: 504 } });

    expect(() => answer({ messageId, response: 'late' })).not.toThrow();
  });
});
