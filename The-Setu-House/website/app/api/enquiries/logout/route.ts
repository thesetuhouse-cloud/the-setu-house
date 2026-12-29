import { inboxCookieAttributes, inboxSessionCookieName } from "@/app/inbox-auth";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (
    origin !== new URL(request.url).origin ||
    request.headers.get("sec-fetch-site") === "cross-site"
  ) {
    return new Response("Please sign out from this site.", { status: 403 });
  }

  const headers = new Headers({
    Location: new URL("/", request.url).toString(),
    "Cache-Control": "no-store",
    "Set-Cookie": `${inboxSessionCookieName()}=; ${inboxCookieAttributes().replace(/Max-Age=\d+/, "Max-Age=0")}`,
  });
  return new Response(null, { status: 303, headers });
}
