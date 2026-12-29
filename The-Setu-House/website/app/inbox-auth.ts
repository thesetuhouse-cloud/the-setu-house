import { cookies } from "next/headers";
import {
  createInboxSessionToken,
  verifyInboxSessionToken,
} from "@/lib/inbox-session";

const SESSION_TTL_SECONDS = 8 * 60 * 60;

export type InboxAuthConfig = {
  email: string;
  password: string;
  sessionSecret: string;
};

export function inboxAuthConfigured(): boolean {
  return Boolean(
    process.env.ENQUIRY_OWNER_EMAIL?.trim() &&
    (process.env.ENQUIRY_ADMIN_PASSWORD?.length ?? 0) >= 12 &&
    (process.env.ENQUIRY_SESSION_SECRET?.length ?? 0) >= 32,
  );
}

export function getInboxAuthConfig(): InboxAuthConfig {
  const email = process.env.ENQUIRY_OWNER_EMAIL?.trim().toLowerCase();
  const password = process.env.ENQUIRY_ADMIN_PASSWORD;
  const sessionSecret = process.env.ENQUIRY_SESSION_SECRET;
  if (!email || !password || !sessionSecret) {
    throw new Error("Set ENQUIRY_OWNER_EMAIL, ENQUIRY_ADMIN_PASSWORD, and ENQUIRY_SESSION_SECRET.");
  }
  if (password.length < 12 || sessionSecret.length < 32) {
    throw new Error("ENQUIRY_ADMIN_PASSWORD must be at least 12 characters and ENQUIRY_SESSION_SECRET at least 32 characters.");
  }
  return { email, password, sessionSecret };
}

export function inboxSessionCookieName(): string {
  return process.env.NODE_ENV === "production"
    ? "__Host-setu-inbox"
    : "setu-inbox";
}

export function createInboxCookieValue(email: string, sessionSecret: string): string {
  return createInboxSessionToken(
    email,
    sessionSecret,
    Date.now() + SESSION_TTL_SECONDS * 1000,
  );
}

export async function hasInboxSession(): Promise<boolean> {
  if (!inboxAuthConfigured()) return false;
  const { email, sessionSecret } = getInboxAuthConfig();
  const token = (await cookies()).get(inboxSessionCookieName())?.value;
  return Boolean(token && verifyInboxSessionToken(token, email, sessionSecret));
}

export function inboxCookieAttributes(): string {
  return `Path=/; HttpOnly; SameSite=Strict; Max-Age=${SESSION_TTL_SECONDS}${
    process.env.NODE_ENV === "production" ? "; Secure" : ""
  }`;
}
