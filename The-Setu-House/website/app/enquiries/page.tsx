import { env } from "cloudflare:workers";
import { desc } from "drizzle-orm";
import { requireChatGPTUser } from "@/app/chatgpt-auth";
import { getDb } from "@/db";
import { enquiries } from "@/db/schema";
import { interests, isInterest } from "@/lib/enquiry";
import { Label } from "@/components/site/shared";

export const dynamic = "force-dynamic";
export const metadata = {title: "Enquiries | The Setu House", robots: { index: false, follow: false }};

export default async function Inbox({searchParams}: {searchParams: Promise<{page?:string}>}) {
  const user = await requireChatGPTUser("/enquiries");
  const owner = env.ENQUIRY_OWNER_EMAIL?.trim().toLowerCase();
  if (!owner || user.email.trim().toLowerCase() !== owner) {
    return <section className="wrap section-pad intro">
      <h1>Private inbox</h1>
      <p>Only the site owner can view enquiries.</p>
      <a href="/" className="button navy">Return home</a>
    </section>;
  }
  const page = Math.min(1000000, Math.max(1, parseInt((await searchParams).page || "1", 10) || 1));
  const rows = await getDb().select().from(enquiries).orderBy(desc(enquiries.createdAt),desc(enquiries.id)).limit(26).offset((page-1)*25);
  return <section className="wrap section-pad inbox">
    <Label>Private inbox</Label>
    <h1>Enquiries</h1>
    {rows.length === 0 && <p>No enquiries on this page.</p>}
    {rows.slice(0,25).map(row => <details key={row.id}>
      <summary><strong>{row.name}</strong> {isInterest(row.service) && interests[row.service]}
        <time dateTime={new Date(row.createdAt).toISOString()}>{new Date(row.createdAt).toLocaleString("en-IN", {timeZone: "Asia/Kolkata", dateStyle:"medium", timeStyle:"short"})} IST</time>
      </summary>
      {(row.role || row.company) && <p>{[row.role,row.company].filter(Boolean).join(" · ")}</p>}
      <p>Preferred contact method · {row.method}</p>
      <p><a className="text-link" href={`mailto:${row.email}`}>{row.email}</a>{" "}
        {row.phone && <a className="text-link" href={`tel:${row.phone.replace(/[^0-9+]/g,"")}`}>{row.phone}</a>}</p>
      <p className="message">{row.message}</p>
    </details>)}
    <nav className="actions" aria-label="Inbox pages">
      {page > 1 && <a className="text-link" href={`/enquiries?page=${page-1}`}>Newer enquiries</a>}
      {rows.length > 25 && <a className="text-link" href={`/enquiries?page=${page+1}`}>Older enquiries</a>}
    </nav>
  </section>;
}
