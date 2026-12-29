import axios from 'axios';

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onTurnstileLoad';
const TIMEOUT = 15000;

let scriptPromise;

/**
 * Loads Cloudflare Turnstile once, the first time a form is used,
 * so pages do not pay for it until a visitor needs it.
 */
function loadTurnstile() {
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      const fail = (message) => {
        clearTimeout(timer);
        script.remove();
        reject(new Error(message));
      };
      const timer = setTimeout(() => fail('Turnstile timed out'), TIMEOUT);

      window.onTurnstileLoad = () => {
        clearTimeout(timer);
        resolve(window.turnstile);
      };
      script.src = SCRIPT_URL;
      script.async = true;
      script.onerror = () => fail('Turnstile failed to load');
      document.head.appendChild(script);
    }).catch((error) => {
      scriptPromise = undefined; // allow another try on the next submit
      throw error;
    });
  }
  return scriptPromise;
}

/**
 * Runs one check and resolves with its token. Nothing is shown unless Cloudflare
 * needs the visitor to tick a box, which then appears at the bottom of the screen.
 */
async function getToken(action) {
  const turnstile = await loadTurnstile();
  const container = document.createElement('div');
  container.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:2147483647;';
  document.body.appendChild(container);

  let widgetId;
  let timer;

  try {
    return await new Promise((resolve, reject) => {
      const fail = () => reject(new Error('Turnstile check failed'));
      timer = setTimeout(fail, TIMEOUT);

      widgetId = turnstile.render(container, {
        sitekey: SITE_KEY,
        action,
        appearance: 'interaction-only',
        retry: 'never',
        'response-field': false,
        callback: resolve,
        'before-interactive-callback': () => clearTimeout(timer), // let the visitor take their time
        'timeout-callback': fail,
        'unsupported-callback': fail,
        'error-callback': (code) => {
          console.error('[turnstile] error', code);
          fail();
          return true;
        },
      });
    });
  } finally {
    clearTimeout(timer);
    if (widgetId) turnstile.remove(widgetId);
    container.remove();
  }
}

/** Use as a form's onFocus handler so the script is ready before submit. */
export function preloadTurnstile() {
  if (SITE_KEY) loadTurnstile().catch(() => {});
}

/**
 * Posts to one of our form endpoints with a fresh Turnstile token.
 * Tokens are single use, so every request gets its own.
 */
export async function postWithTurnstile(url, data) {
  // '/api/mail-chimp' -> 'mail_chimp'; must match the action checked by the endpoint
  const action = url.replace('/api/', '').replace(/\W/g, '_');
  const turnstileToken = SITE_KEY ? await getToken(action) : '';

  return axios.post(url, { ...data, turnstileToken });
}
