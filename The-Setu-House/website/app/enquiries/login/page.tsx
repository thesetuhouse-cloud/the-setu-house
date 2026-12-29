import { redirect } from "next/navigation";
import { hasInboxSession, inboxAuthConfigured } from "@/app/inbox-auth";

export const metadata = {
  title: "Inbox sign in | The Setu House",
  robots: { index: false, follow: false },
};

export default async function InboxLogin({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await hasInboxSession()) redirect("/enquiries");
  const { error } = await searchParams;

  return <section className="wrap section-pad intro">
    <h1>Private inbox</h1>
    {!inboxAuthConfigured() ? (
      <p>Inbox sign-in is not configured. Set the required Vercel environment variables before using this page.</p>
    ) : (
      <>
        {error === "invalid" && <p role="alert">That email or password was not accepted.</p>}
        {error === "throttled" && <p role="alert">Too many attempts. Wait 15 minutes, then try again.</p>}
        <form className="enquiry-card form-grid" action="/api/enquiries/login" method="post">
          <div className="field wide">
            <label htmlFor="email">Owner email</label>
            <input id="email" name="email" type="email" autoComplete="username" required maxLength={254}/>
          </div>
          <div className="field wide">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" autoComplete="current-password" required maxLength={256}/>
          </div>
          <button className="button primary wide" type="submit">Sign in</button>
        </form>
      </>
    )}
  </section>;
}
