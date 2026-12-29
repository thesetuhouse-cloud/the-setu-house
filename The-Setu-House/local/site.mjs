import { randomBytes } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import renderer from '../build/render.cjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const media = new Map([
  ['.webp', 'image/webp'], ['.jpg', 'image/jpeg'], ['.svg', 'image/svg+xml'],
  ['.woff2', 'font/woff2'], ['.txt', 'text/plain; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'], ['.js', 'text/javascript; charset=utf-8']
]);

// Only explicitly listed, public resources are reachable over HTTP.
function readAssets() {
  const assets = new Map();
  function add(route, file) {
    const mime = media.get(extname(file));
    if (mime) assets.set(route, { mime, body: readFileSync(join(root, file)) });
  }
  for (const folder of ['images', 'fonts']) {
    for (const file of readdirSync(join(root, 'website/public', folder), { withFileTypes: true })) {
      if (file.isFile()) add('/' + folder + '/' + file.name, 'website/public/' + folder + '/' + file.name);
    }
  }
  add('/favicon.svg', 'website/public/favicon.svg');
  add('/site.css', 'website/app/globals.css');
  add('/inbox.css', 'local/inbox.css');
  add('/browser.js', 'build/browser.js');
  return assets;
}

const idPattern = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
const html = 'text/html; charset=utf-8';
const plain = 'text/plain; charset=utf-8';
function response(body, status = 200, type = html, extra = {}) {
  return {
    status, body, headers: {
      'Content-Type': type, 'Cache-Control': 'private, no-store',
      'Content-Security-Policy': "default-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'; object-src 'none'",
      'X-Content-Type-Options': 'nosniff', 'X-Robots-Tag': 'noindex, nofollow',
      'Referrer-Policy': 'same-origin', ...extra
    }
  };
}
const json = (data, status) => response(JSON.stringify(data), status, 'application/json; charset=utf-8');
const redirect = cookie => response('', 303, plain, { 'Location': '/enquiries', 'Set-Cookie': cookie });
const tooLarge = () => json({ error: 'Please shorten your message and try again.' }, 413);

export function createSite(dataDirectory = join(root, 'data')) {
  const assets = readAssets();
  const migration = readFileSync(join(root, 'website/drizzle/0000_light_iron_monger.sql'), 'utf8');
  mkdirSync(dataDirectory, { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(join(dataDirectory, 'enquiries.sqlite'));
  db.exec('PRAGMA busy_timeout=3000;');
  db.exec(migration.replaceAll('CREATE TABLE ', 'CREATE TABLE IF NOT EXISTS ')
    .replaceAll('CREATE INDEX ', 'CREATE INDEX IF NOT EXISTS '));
  const existing = db.prepare('SELECT 1 AS seen FROM enquiries WHERE id = ?');
  const count = db.prepare('SELECT COUNT(*) AS n FROM enquiries WHERE work_email = ? AND created_at > ?');
  const save = db.prepare('INSERT INTO enquiries (id, created_at, name, work_email, phone, company, designation, interest, requirements, contact_method) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(id) DO NOTHING');
  const recent = db.prepare('SELECT * FROM enquiries ORDER BY created_at DESC, id DESC LIMIT 26 OFFSET ?');
  const inboxCode = randomBytes(8).toString('hex');
  const cookieOptions = '; Path=/enquiries; HttpOnly; SameSite=Strict';
  let session = '';
  let attempts = [];

  function submit(body) {
    let raw;
    try { raw = JSON.parse(body); }
    catch { return json({ error: 'We couldn’t read your enquiry. Please send it again.' }, 400); }
    if (!raw || typeof raw !== 'object' || raw.website || typeof raw.id !== 'string' || !idPattern.test(raw.id))
      return json({ error: 'Please refresh the page and try again.' }, 400);
    const { data, errors } = renderer.validate(raw);
    if (Object.keys(errors).length) return json({ errors }, 422);
    try {
      const now = Date.now();
      if (existing.get(raw.id)) return json({ received: true }, 201);
      if (count.get(data.email, now - 600000).n >= 5)
        return json({ error: 'We’ve received several enquiries from this email. Please wait ten minutes before trying again.' }, 429);
      save.run(raw.id, now, data.name, data.email, data.phone, data.company, data.role,
        data.service, data.message, data.method);
      return json({ received: true }, 201);
    } catch {
      return json({ error: 'We couldn’t save your enquiry. Your answers are still here. Please try again shortly.' }, 503);
    }
  }

  async function route(method, url, headers, body = '') {
    const path = url.pathname.replace(/\/+$/, '') || '/';
    const type = (headers['content-type'] || '').split(';')[0].trim().toLowerCase();
    const signedIn = !!session && (headers.cookie || '').split(/;\s*/).includes('setu_inbox=' + session);
    if (method === 'POST') {
      if (headers['sec-fetch-site'] === 'cross-site' || headers.origin !== url.origin)
        return json({ error: 'Please use the form on this site.' }, 403);
      if (Buffer.byteLength(body) > 24000) return tooLarge();
      if (path === '/api/enquiries') {
        if (type !== 'application/json') return json({ error: 'Please use the enquiry form on this site.' }, 403);
        return submit(body);
      }
      if (type !== 'application/x-www-form-urlencoded') return response('Invalid form.', 415, plain);
      if (path === '/enquiries/login') {
        const now = Date.now();
        attempts = attempts.filter(value => value > now - 60000);
        if (attempts.length >= 10)
          return response(renderer.renderInbox(null, 1, 'Wait one minute and try again.'), 429);
        if (new URLSearchParams(body).get('code') !== inboxCode) {
          attempts.push(now);
          return response(renderer.renderInbox(null, 1, 'Check the code in the server window and try again.'), 403);
        }
        attempts = [];
        session = randomBytes(32).toString('hex');
        return redirect('setu_inbox=' + session + cookieOptions);
      }
      if (path === '/enquiries/logout') {
        if (signedIn) session = '';
        return redirect('setu_inbox=; Max-Age=0' + cookieOptions);
      }
      return response('Page not found.', 404, plain);
    }
    if (method !== 'GET' && method !== 'HEAD') return response('Method not allowed.', 405, plain);
    if (path === '/api/enquiries') return json({ error: 'Use the contact form.' }, 405);
    if (path === '/enquiries') {
      if (!signedIn) return response(renderer.renderInbox(null));
      const page = Math.max(1, Math.min(1000000, parseInt(url.searchParams.get('page'), 10) || 1));
      return response(renderer.renderInbox(recent.all((page - 1) * 25), page));
    }
    if (path === '/robots.txt') return response('User-agent: *\nDisallow: /\n', 200, plain);
    if (path === '/sitemap.xml') {
      const map = readFileSync(join(root, 'website/public/sitemap.xml'), 'utf8');
      return response(map.replaceAll('https://the-setu-house.fleecydrum256.chatgpt.site', url.origin), 200, 'application/xml');
    }
    const asset = assets.get(path);
    if (asset) return response(asset.body, 200, asset.mime);
    const result = await renderer.renderPublic(path, url.searchParams.get('service') ?? undefined);
    return response(result.body, result.status);
  }

  // The laptop launcher accepts only requests addressed to its own loopback port.
  const listener = (getOrigin = req => {
    const port = req.socket.localPort;
    return ['127.0.0.1:' + port, 'localhost:' + port].includes(req.headers.host) ? 'http://' + req.headers.host : null;
  }) => async (req, res) => {
    function send({ status, headers, body }) {
      res.writeHead(status, headers);
      res.end(req.method === 'HEAD' ? undefined : body);
    }
    try {
      const origin = getOrigin(req);
      if (!origin || !req.url.startsWith('/') || req.url.startsWith('//'))
        return send(response('Invalid local address.', 403, plain));
      const url = new URL(req.url, origin);
      if (url.origin !== origin) return send(response('Invalid local address.', 403, plain));
      const chunks = [];
      let bytes = 0;
      if (Number(req.headers['content-length']) > 24000) { req.resume(); return send(tooLarge()); }
      if (req.method === 'POST') {
        for await (const chunk of req) {
          bytes += chunk.length;
          if (bytes > 24000) return send(tooLarge());
          chunks.push(chunk);
        }
      }
      send(await route(req.method, url, req.headers, Buffer.concat(chunks).toString('utf8')));
    } catch (err) {
      if (!res.headersSent) send(response('Unable to load this page. Please restart the local server.', 500, plain));
      console.error('Request error:', err.code || err.name);
    }
  };
  return { inboxCode, listener, close: () => db.close() };
}
