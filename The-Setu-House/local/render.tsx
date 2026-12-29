import { renderToString, renderToStaticMarkup } from 'react-dom/server';
import { page } from './pages';
import { Footer, Label } from '@/components/site/shared';
import { Wordmark } from '@/components/site/wordmark';
import { interests, isInterest } from '@/lib/enquiry';
export { validate } from '@/lib/enquiry';

function html(title: string, description: string, contents: string, hydrate: boolean) {
  const head = renderToStaticMarkup(<head>
    <meta charSet="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#fbfaf6" />
    <title>{title}</title>
    <meta name="description" content={description} />
    <meta name="robots" content="noindex,nofollow" />
    <link rel="icon" href="/favicon.svg" />
    <link rel="preload" href="/fonts/newsreader-latin-standard-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
    <link rel="preload" href="/fonts/dm-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
    <link rel="stylesheet" href="/site.css" />
    {!hydrate && <link rel="stylesheet" href="/inbox.css" />}
    {hydrate && <script src="/browser.js" defer />}
  </head>);
  return '<!doctype html><html lang="en">' + head + '<body><div id="site">' +
    contents + '</div></body></html>';
}

export async function renderPublic(path: string, service?: string) {
  const { tree, meta, status } = await page(path, service);
  return {
    status, body: html(String(meta?.title || 'Page not found | The Setu House'),
      meta?.description || '', renderToString(tree), true)
  };
}

type Row = {
  id: string, created_at: number, name: string, work_email: string, phone: string,
  company: string, designation: string, interest: string, requirements: string, contact_method: string
};

function Records({ rows, number }: { rows: Row[], number: number }) {
  return <section className="wrap section-pad inbox">
    <Label>Private inbox</Label>
    <h1>Enquiries</h1>
    {rows.length === 0 && <p>{number === 1 ? 'No local enquiries yet.' : 'No enquiries on this page.'}</p>}
    {rows.slice(0, 25).map(row => <details key={row.id}>
      <summary><strong>{row.name}</strong>{isInterest(row.interest) && interests[row.interest]}
        <time dateTime={new Date(row.created_at).toISOString()}>{new Date(row.created_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })} IST</time>
      </summary>
      {(row.designation || row.company) && <p>{[row.designation, row.company].filter(Boolean).join(' · ')}</p>}
      <p>Preferred contact method · {row.contact_method}</p>
      <p><a className="text-link" href={'mailto:' + encodeURIComponent(row.work_email).replace('%40', '@')}>{row.work_email}</a>{' '}
        {row.phone && <a className="text-link" href={'tel:' + row.phone.replace(/[^0-9+]/g, '')}>{row.phone}</a>}</p>
      <p className="message">{row.requirements}</p>
    </details>)}
    <nav className="actions" aria-label="Inbox pages">
      {number > 1 && <a className="text-link" href={'/enquiries?page=' + (number - 1)}>Newer enquiries</a>}
      {rows.length > 25 && <a className="text-link" href={'/enquiries?page=' + (number + 1)}>Older enquiries</a>}
    </nav>
  </section>;
}

export function renderInbox(rows: Row[] | null, number = 1, error = '') {
  const markup = renderToStaticMarkup(<>
    <header className="site-header"><div className="wrap header-inner">
      <Wordmark />
      {rows ? <form method="post" action="/enquiries/logout">
        <button className="button navy compact">Sign out</button>
      </form> : <a className="text-link" href="/">Home</a>}
    </div></header>
    <main id="main">
      {rows ? <Records rows={rows} number={number} /> :
        <section className="contact section-pad">
          <div className="wrap"><form method="post" action="/enquiries/login" className="enquiry-card local-login">
            <Label>Private inbox</Label>
            <h1>Enquiries</h1>
            <p>Enter the inbox code shown in the window where you started the website. The code changes each time you start the server.</p>
            <div className="field">
              <label htmlFor="code">Inbox code</label>
              <input id="code" name="code" type="password" required maxLength={64} autoComplete="one-time-code" />
              {error && <span className="field-error" role="alert">{error}</span>}
            </div>
            <button className="button primary">Open inbox</button>
          </form></div>
        </section>}
    </main><Footer />
  </>);
  return html('Enquiries | The Setu House', 'Local enquiry inbox', markup, false);
}
