import { and, count, eq, gt } from "drizzle-orm";
import { getDb } from "@/db";
import { enquiries } from "@/db/schema";
import { validate } from "@/lib/enquiry";
import { airtableConfig, createAirtableEnquiry } from "@/lib/airtable";

const reply = (body: object, status: number) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json") ||
      request.headers.get("sec-fetch-site") === "cross-site") {
    return reply({ error: "Please use the enquiry form on this site." }, 403);
  }
  const tooLarge = () => reply({ error: "Please shorten your message and try again." }, 413);
  if (Number(request.headers.get("content-length")) > 24000) return tooLarge();
  let body;
  try {
    const text = await request.text();
    if (text.length > 24000) return tooLarge();
    body = JSON.parse(text);
  } catch {
    return reply({ error: "We couldn’t read your enquiry. Please send it again." }, 400);
  }
  if (!body || typeof body !== "object" || body.website ||
      !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(body.id)) {
    return reply({ error: "Please refresh the page and try again." }, 400);
  }
  const { errors, data } = validate(body);
  if (Object.keys(errors).length) return reply({ errors }, 422);
  try {
    const db = getDb();
    const now = Date.now();
    const [recent] = await db.select({ total: count() }).from(enquiries)
      .where(and(eq(enquiries.email, data.email), gt(enquiries.createdAt, now - 600000)));
    if (recent.total >= 5) {
      return reply({ error: "We’ve received several enquiries from this email. Please wait ten minutes before trying again." }, 429);
    }
    // The browser retains its submission ID on a network retry.
    await db.insert(enquiries).values({ id: body.id, createdAt: now, ...data })
      .onConflictDoNothing({ target: enquiries.id });
    const airtable = airtableConfig({
      AIRTABLE_ACCESS_TOKEN: process.env.AIRTABLE_ACCESS_TOKEN,
      AIRTABLE_BASE_ID: process.env.AIRTABLE_BASE_ID,
      AIRTABLE_TABLE_NAME: process.env.AIRTABLE_TABLE_NAME,
    });
    if (airtable) {
      try {
        await createAirtableEnquiry(airtable, body.id, now, data);
      } catch (error) {
        console.error("Airtable enquiry sync failed", error);
        return reply({ error: "Your enquiry was saved, but Airtable is unavailable. Please try again shortly." }, 503);
      }
    }
    return reply({ received: true }, 201);
  } catch (error) {
    console.error("Enquiry could not be saved", error);
    return reply({ error: "We couldn’t save your enquiry. Your answers are still here. Please try again shortly." }, 503);
  }
}
