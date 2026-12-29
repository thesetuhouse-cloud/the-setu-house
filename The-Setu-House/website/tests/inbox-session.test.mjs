import test from "node:test";
import assert from "node:assert/strict";
import {
  createInboxSessionToken,
  verifyInboxSessionToken,
} from "../lib/inbox-session.ts";

const email = "owner@example.com";
const secret = "a-session-secret-with-at-least-32-characters";
const now = Date.now();

test("accepts a valid session for its configured owner before expiration", () => {
  const token = createInboxSessionToken(email, secret, now + 60_000);
  assert.equal(verifyInboxSessionToken(token, email, secret, now), true);
});

test("rejects expired, altered, wrong-owner, and malformed sessions", () => {
  const expired = createInboxSessionToken(email, secret, now);
  const valid = createInboxSessionToken(email, secret, now + 60_000);
  const [payload, signature] = valid.split(".");
  const altered = `${payload}.${signature.slice(0, -1)}A`;

  assert.equal(verifyInboxSessionToken(expired, email, secret, now), false);
  assert.equal(verifyInboxSessionToken(valid, "other@example.com", secret, now), false);
  assert.equal(verifyInboxSessionToken(altered, email, secret, now), false);
  assert.equal(verifyInboxSessionToken("not-a-session", email, secret, now), false);
});
