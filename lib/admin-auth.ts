import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

export const ADMIN_COOKIE = 'hello_ub_admin';
const SESSION_SECONDS = 8 * 60 * 60;
const PIN_PATTERN = /^\d{8}$/;

function config() {
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!password || (!PIN_PATTERN.test(password) && password.length < 12) || !secret || secret.length < 32) return null;
  return { password, secret };
}

export function adminConfigured() { return config() !== null; }
export function pinLoginEnabled() { const credentials = config(); return Boolean(credentials && PIN_PATTERN.test(credentials.password)); }

function digest(value: string) { return createHash('sha256').update(value).digest(); }
export function passwordMatches(value: unknown) {
  const credentials = config();
  return Boolean(credentials && typeof value === 'string' && value.length <= 1024
    && timingSafeEqual(digest(value), digest(credentials.password)));
}

function signature(payload: string) {
  const credentials = config();
  if (!credentials) return null;
  return createHmac('sha256', credentials.secret)
    .update(digest(credentials.password)).update(payload).digest('hex');
}

export function issueSession(now = Date.now()) {
  const payload = `${Math.floor(now / 1000) + SESSION_SECONDS}.${randomBytes(24).toString('hex')}`;
  const sig = signature(payload);
  if (!sig) throw new Error('Admin is not configured');
  return `${payload}.${sig}`;
}

export function validSession(token?: string, now = Date.now()) {
  if (!token || !/^\d{1,12}\.[a-f0-9]{48}\.[a-f0-9]{64}$/.test(token)) return false;
  const [expires, nonce, supplied] = token.split('.');
  const expiry = Number(expires);
  const seconds = Math.floor(now / 1000);
  if (expiry <= seconds || expiry > seconds + SESSION_SECONDS) return false;
  const expected = signature(`${expires}.${nonce}`);
  return Boolean(expected && timingSafeEqual(Buffer.from(expected, 'hex'), Buffer.from(supplied, 'hex')));
}

export const sessionCookieOptions = {
  httpOnly: true, secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict' as const, path: '/', maxAge: SESSION_SECONDS,
};

/** All cookie-authenticated mutations must come from the site's own origin. */
export function sameOrigin(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  try {
    const url = new URL(origin);
    const actual = new URL(request.url);
    // Vercel preserves the public Host header; local development uses the request URL.
    const host = request.headers.get('host') || actual.host;
    return url.host === host && url.protocol === actual.protocol;
  } catch { return false; }
}
