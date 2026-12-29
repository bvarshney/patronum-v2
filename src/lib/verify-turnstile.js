// Server only: used by the form endpoints in src/pages/api.

const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const MAX_TOKEN_LENGTH = 2048;

/**
 * Checks the Cloudflare Turnstile token sent with a form request.
 * Returns true when the request may continue; otherwise it has already sent the error response.
 */
export async function verifyTurnstile(req, res, action) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  const isDevelopment = process.env.NODE_ENV === 'development';

  if (!secret) {
    if (isDevelopment) {
      console.warn('[turnstile] TURNSTILE_SECRET_KEY is not set, skipping the check in development.');
      return true;
    }
    console.error('[turnstile] TURNSTILE_SECRET_KEY is not set, rejecting the request.');
    res.status(503).json({ error: 'Form is temporarily unavailable. Please try again later.' });
    return false;
  }

  const token = req.body?.turnstileToken;

  if (typeof token !== 'string' || !token || token.length > MAX_TOKEN_LENGTH) {
    console.warn(`[turnstile] ${action}: rejected, no valid token`);
    res.status(400).json({ error: 'Security check is missing. Please refresh and try again.' });
    return false;
  }

  let result;

  try {
    const response = await fetch(VERIFY_URL, {
      method: 'POST',
      body: new URLSearchParams({ secret, response: token }),
      signal: AbortSignal.timeout(8000),
    });
    result = await response.json();
  } catch (error) {
    console.error(`[turnstile] ${action}: could not reach Cloudflare:`, error.message);
    res.status(503).json({ error: 'Could not verify the request. Please try again.' });
    return false;
  }

  // Cloudflare's public test keys return no action, so they only work in development
  const isTestKey = isDevelopment && result.metadata?.result_with_testing_key;

  if (!result.success || (result.action !== action && !isTestKey)) {
    console.warn(
      `[turnstile] ${action}: rejected, action=${result.action} errors=${result['error-codes'] || 'none'}`
    );
    res.status(403).json({ error: 'Security check failed. Please try again.' });
    return false;
  }

  return true;
}
