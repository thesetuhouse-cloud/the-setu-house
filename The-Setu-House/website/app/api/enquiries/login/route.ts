import { createHmac, timingSafeEqual } from "node:crypto";
import { eq, sql } from "drizzle-orm";
import {
  createInboxCookieValue,
  getInboxAuthConfig,
  inboxCookieAttributes,
  inboxSessionCookieName,
} from "@/app/inbox-auth";
import { getDb } from "@/db";
import { adminLoginAttempts } from "@/db/schema";

const loginWindowMs = 15 * 60 * 1000;
const maxAttempts = 5;

function redirect(request: Request, path: string, cookie?: string): Response {
  const headers = new Headers({
    Location: new URL(path, request.url).toString(),
    "Cache-Control": "no-store",
  });
  if (cookie) headers.set("Set-Cookie", cookie);
  return new Response(null, { status: 303, headers });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (
    origin !== new URL(request.url).origin ||
    request.headers.get("sec-fetch-site") === "cross-site"
  ) {
    return new Response("Please sign in from this site.", { status: 403 });
  }

  if (
    request.headers.get("content-type")?.split(";")[0] !== "application/x-www-form-urlencoded" ||
    Number(request.headers.get("content-length")) > 4096
  ) {
    return new Response("Invalid sign-in request.", { status: 400 });
  }

  let body: string;
  try {
    body = await request.text();
  } catch {
    return new Response("Invalid sign-in request.", { status: 400 });
  }
  if (body.length > 4096) {
    return new Response("Invalid sign-in request.", { status: 400 });
  }
  const params = new URLSearchParams(body);

  let config;
  try {
    config = getInboxAuthConfig();
  } catch (error) {
    console.error("Inbox authentication is not configured", error);
    return new Response("Inbox authentication is not configured.", { status: 503 });
  }

  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const clientIp = forwardedFor || request.headers.get("x-real-ip")?.trim() || "unknown";
  const ipHash = createHmac("sha256", config.sessionSecret).update(clientIp).digest("hex");
  const now = Date.now();
  const [attempt] = await getDb()
    .insert(adminLoginAttempts)
    .values({ ipHash, windowStart: now, attempts: 1 })
    .onConflictDoUpdate({
      target: adminLoginAttempts.ipHash,
      set: {
        attempts: sql`CASE WHEN ${adminLoginAttempts.windowStart} <= ${now - loginWindowMs} THEN 1 ELSE ${adminLoginAttempts.attempts} + 1 END`,
        windowStart: sql`CASE WHEN ${adminLoginAttempts.windowStart} <= ${now - loginWindowMs} THEN ${now} ELSE ${adminLoginAttempts.windowStart} END`,
      },
    })
    .returning({ attempts: adminLoginAttempts.attempts });

  if (!attempt) throw new Error("Inbox rate-limit counter was not returned.");
  if (attempt.attempts > maxAttempts) {
    return redirect(request, "/enquiries/login?error=throttled");
  }

  const email = params.get("email")?.trim().toLowerCase() ?? "";
  const password = params.get("password") ?? "";
  const submittedPassword = Buffer.from(password);
  const expectedPassword = Buffer.from(config.password);
  const passwordMatches = submittedPassword.length === expectedPassword.length &&
    timingSafeEqual(submittedPassword, expectedPassword);
  if (email !== config.email || !passwordMatches) {
    return redirect(request, "/enquiries/login?error=invalid");
  }

  await getDb().delete(adminLoginAttempts).where(eq(adminLoginAttempts.ipHash, ipHash));
  const token = createInboxCookieValue(config.email, config.sessionSecret);
  return redirect(
    request,
    "/enquiries",
    `${inboxSessionCookieName()}=${token}; ${inboxCookieAttributes()}`,
  );
}
