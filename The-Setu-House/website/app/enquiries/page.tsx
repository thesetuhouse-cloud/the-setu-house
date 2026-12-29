import { desc } from "drizzle-orm";
import { redirect } from "next/navigation";
import { hasInboxSession } from "@/app/inbox-auth";
import { getDb } from "@/db";
import { enquiries } from "@/db/schema";
import { interests, isInterest } from "@/lib/enquiry";
import { Label } from "@/components/site/shared";

export const dynamic = "force-dynamic";
export const metadata = {title: "Enquiries | The Setu House", robots: { index: false, follow: false }};

export default async function Inbox({searchParams}: {searchParams: Promise<{page?:string}>}) {
  if (!await hasInboxSession()) redirect("/enquiries/login");
  const page = Math.min(1000000, Math.max(1, parseInt((await searchParams).page || "1", 10) || 1));
  const rows = await getDb().select().from(enquiries).orderBy(desc(enquiries.createdAt),desc(enquiries.id)).limit(26).offset((page-1)*25);
  return <section className="wrap section-pad inbox">
    <Label>Private inbox</Label>
    <h1>Enquiries</h1>
    <form action="/api/enquiries/logout" method="post">
      <button className="button navy" type="submit">Sign out</button>
    </form>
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
