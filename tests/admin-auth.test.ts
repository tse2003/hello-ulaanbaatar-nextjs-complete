import { test } from 'node:test';
import assert from 'node:assert/strict';
import { adminConfigured, issueSession, passwordMatches, sameOrigin, validSession } from '../lib/admin-auth';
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
