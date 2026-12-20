import { test } from 'node:test';
import assert from 'node:assert/strict';
import { adminConfigured, issueSession, passwordMatches, pinLoginEnabled, sameOrigin, validSession } from '../lib/admin-auth';
import { loginBuckets } from '../lib/login-limit';
import { isPageSlug } from '../lib/content';

test('admin only activates with sufficiently long unique credentials; session is signed and expires', () => {
  const oldPassword = process.env.ADMIN_PASSWORD, oldSecret = process.env.ADMIN_SESSION_SECRET;
  try {
    delete process.env.ADMIN_PASSWORD; delete process.env.ADMIN_SESSION_SECRET;
    assert.equal(adminConfigured(), false);
    assert.equal(validSession('anything'), false);
    process.env.ADMIN_PASSWORD = 'test-long-password-123';
    process.env.ADMIN_SESSION_SECRET = 'test-secret-for-signing-sessions-123456789';
    assert.equal(adminConfigured(), true);
    assert.equal(passwordMatches('test-long-password-123'), true);
    assert.equal(passwordMatches('wrong'), false);
    const now = 1_800_000_000_000;
    const token = issueSession(now);
    assert.equal(validSession(token, now), true);
    assert.equal(validSession(token.slice(0,-1) + (token.endsWith('0') ? '1' : '0'), now), false);
    assert.equal(validSession(token, now + 8*60*60*1000), false);
    process.env.ADMIN_PASSWORD = 'rotated-strong-password';
    assert.equal(validSession(token, now), false);
  } finally {
    if(oldPassword === undefined) delete process.env.ADMIN_PASSWORD; else process.env.ADMIN_PASSWORD = oldPassword;
    if(oldSecret === undefined) delete process.env.ADMIN_SESSION_SECRET; else process.env.ADMIN_SESSION_SECRET = oldSecret;
  }
});
test('mutations reject missing or cross-site origins and unknown slugs', () => {
  const url = 'https://example.com/api/admin/session/';
  assert.equal(sameOrigin(new Request(url, {headers: {origin:'https://example.com'}})), true);
  assert.equal(sameOrigin(new Request(url, {headers: {origin:'https://evil.example'}})), false);
  assert.equal(sameOrigin(new Request(url)), false);
  assert.equal(sameOrigin(new Request(url, {headers: {origin:'http://example.com'}})), false);
  assert.equal(isPageSlug('about'), true);
  assert.equal(isPageSlug('__proto__'), false);
  assert.equal(isPageSlug('random'), false);
});

test('PIN mode accepts precisely eight digits and uses the same signed sessions', () => {
  const oldPassword = process.env.ADMIN_PASSWORD, oldSecret = process.env.ADMIN_SESSION_SECRET;
  try {
    process.env.ADMIN_SESSION_SECRET = 'test-secret-for-signing-sessions-123456789';
    process.env.ADMIN_PASSWORD = '01234567';
    assert.equal(adminConfigured(), true);
    assert.equal(pinLoginEnabled(), true);
    assert.equal(passwordMatches('01234567'), true);
    assert.equal(passwordMatches('1234567'), false);
    const token = issueSession();
    assert.equal(validSession(token), true);
    process.env.ADMIN_PASSWORD = '12345678';
    assert.equal(validSession(token), false);
    process.env.ADMIN_PASSWORD = '1234';
    assert.equal(adminConfigured(), false);
    process.env.ADMIN_PASSWORD = 'abcdefgh';
    assert.equal(adminConfigured(), false);
    process.env.ADMIN_PASSWORD = 'test-long-password-123';
    assert.equal(pinLoginEnabled(), false);
    assert.equal(adminConfigured(), true);
  } finally {
    if(oldPassword === undefined) delete process.env.ADMIN_PASSWORD; else process.env.ADMIN_PASSWORD = oldPassword;
    if(oldSecret === undefined) delete process.env.ADMIN_SESSION_SECRET; else process.env.ADMIN_SESSION_SECRET = oldSecret;
  }
});

test('PIN throttling applies an individual IP budget and a shared global budget', () => {
  const now = 1_800_000_000_000;
  const a = loginBuckets('192.0.2.1', now, true);
  const b = loginBuckets('192.0.2.2', now, true);
  assert.equal(a[0].limit, 5);
  assert.equal(a[1].limit, 10);
  assert.notEqual(a[0].key, b[0].key);
  assert.equal(a[1].key, b[1].key);
  assert.notEqual(a[1].key, loginBuckets('192.0.2.2', now + 15*60*1000, true)[1].key);
  assert.equal(loginBuckets('192.0.2.1', now, false).length, 1);
});
