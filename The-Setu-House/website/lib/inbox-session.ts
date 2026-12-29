import { createHmac, timingSafeEqual } from "node:crypto";

type InboxSession = {
  email: string;
  expiresAt: number;
};

export function createInboxSessionToken(
  email: string,
  secret: string,
  expiresAt: number,
): string {
  const payload = Buffer.from(JSON.stringify({ email, expiresAt })).toString("base64url");
  const signature = createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

export function verifyInboxSessionToken(
  token: string,
  expectedEmail: string,
  secret: string,
  now = Date.now(),
): boolean {
  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra !== undefined || !/^[A-Za-z0-9_-]+$/.test(signature)) {
    return false;
  }

  const expectedSignature = createHmac("sha256", secret).update(payload).digest();
  let actualSignature: Buffer;
  try {
    actualSignature = Buffer.from(signature, "base64url");
  } catch {
    return false;
  }
  if (
    actualSignature.length !== expectedSignature.length ||
    !timingSafeEqual(actualSignature, expectedSignature)
  ) {
    return false;
  }

  let session: InboxSession;
  try {
    session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as InboxSession;
  } catch {
    return false;
  }
  return typeof session.email === "string" &&
    session.email.trim().toLowerCase() === expectedEmail.trim().toLowerCase() &&
    Number.isSafeInteger(session.expiresAt) &&
    session.expiresAt > now;
}
