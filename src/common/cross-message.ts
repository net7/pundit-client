import { uniqueId } from 'lodash';
import { environment as env } from '../environments/environment';
import { CrossMsgData, CommonEventType } from './types';

/** True in the extension on a web page: model calls go to the background service worker. */
export const crossMessageEnabled = () => !!(
  env.chromeExt && document?.location?.protocol !== 'chrome-extension:'
);

/**
 * How long the page waits for the extension to answer a request. The worker relaying it can
 * stop without answering (Chrome stops it when a fetch takes too long): the page then rejects
 * with a gateway timeout, shown as an error, instead of waiting forever. Above the backend's
 * AI timeout (170 s) and the worker's keepalive (200 s), so a slow answer still arrives.
 */
export const CROSS_MESSAGE_TIMEOUT_MS = 210_000;

/** The error of a request the extension did not answer in time, shaped as an HTTP 504. */
const timeoutError = () => ({
  response: { status: 504, data: { message: 'The extension did not answer in time.' } },
});

const handlers: {
  [x: string]: {
    resolve: (value: unknown) => void;
    reject: (reason?: any) => void;
    timer: ReturnType<typeof setTimeout>;
  } | null;
} = {};

if (addEventListener) {
  addEventListener(CommonEventType.CrossMsgResponse, ((ev: CustomEvent) => {
    const { detail }: { detail: CrossMsgData } = ev;
    const { messageId, response, error } = detail;
    if (handlers[messageId]) {
      clearTimeout(handlers[messageId].timer);
      if (error) {
        handlers[messageId].reject(error);
      } else {
        handlers[messageId].resolve(response);
      }
      // clear
      handlers[messageId] = null;
    }
  }) as EventListener);
}

export function CrossMessage(requestId: string) {
  return (target: any, propertyKey: string, descriptor: PropertyDescriptor) => {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args: any[]) {
      let result;
      if (crossMessageEnabled()) {
        const idPrefix = new Date().valueOf();
        const messageId = uniqueId(`${idPrefix}_`); // message id
        result = new Promise((res, rej) => {
          handlers[messageId] = {
            resolve: res,
            reject: rej,
            timer: setTimeout(() => {
              handlers[messageId] = null;
              rej(timeoutError());
            }, CROSS_MESSAGE_TIMEOUT_MS),
          };
        });
        // emit signal to chrome-ext
        const signal = new CustomEvent(CommonEventType.CrossMsgRequest, {
          detail: {
            messageId,
            requestId,
            args,
          }
        });
        if (dispatchEvent) {
          dispatchEvent(signal);
        }
      } else {
        result = originalMethod.apply(this, args);
      }

      return result;
    };
  };
}
