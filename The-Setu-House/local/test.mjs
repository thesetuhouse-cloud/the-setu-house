import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { Readable } from 'node:stream';
import { createSite } from './site.mjs';

const host = '127.0.0.1:3000';
const origin = 'http://' + host;
const fixture = () => ({ name:'Demo User', email:'local@example.org', company:'Example',
  role:'', phone:'', service:'personal-branding', message:'I would like to discuss personal branding and client acquisition.',
  method:'Email', website:'', id:randomUUID() });

function harness(t) {
  const dir = mkdtempSync(join(tmpdir(), 'setu-local-'));
  let site = createSite(dir);
  t.after(() => { site.close(); rmSync(dir,{recursive:true,force:true}); });
  const request = async (url, {method='GET', body='', headers={}}={}) => {
    const req = Object.assign(Readable.from(body ? [Buffer.from(body)] : []), {
      socket:{localPort:3000}, url, method, headers:{host, ...headers}
    });
    const result = {};
    await site.listener()(req, {
      writeHead(status, headers) { result.status=status; result.headers=headers; },
      end(data) { result.body=data?.toString() ?? ''; }
    });
    return result;
  };
  const post = (data, headers={}) => request('/api/enquiries', {
    method:'POST', body:JSON.stringify(data), headers:{origin,'content-type':'application/json',...headers}
  });
  const form = (url, params, cookie='') => request(url, { method:'POST',
    body:new URLSearchParams(params).toString(),
    headers:{origin, 'content-type':'application/x-www-form-urlencoded', cookie}
  });
  async function login() {
    const result = await form('/enquiries/login',{code:site.inboxCode});
    assert.equal(result.status,303);
    assert.match(result.headers['Set-Cookie'], /HttpOnly; SameSite=Strict/);
    return result.headers['Set-Cookie'].split(';')[0];
  }
  return { request,post,form,login,
    restart() { site.close(); site = createSite(dir); },
    inbox: (cookie='') => request('/enquiries',{headers:{cookie}}) };
}

test('five pages, contact defaults, links and local assets',async t => {
  const {request} = harness(t);
  const urls = new Set(['/images/share.jpg','/inbox.css','/robots.txt','/sitemap.xml']);
  for (const path of ['/','/services','/case-studies','/about','/contact']) {
    const {status,body} = await request(path);
    assert.equal(status,200);
    assert.match(body,/<h1/);
    for (const m of body.matchAll(/(?:href|src)="(\/[^"]*)"/g)) urls.add(m[1]);
    for (const m of body.matchAll(/(\/images\/[\w-]+\.webp)/g)) urls.add(m[1]);
  }
  for (const url of urls) {
    const result = await request(url.split('#')[0]);
    assert.equal(result.status,200,url);
    assert.ok(result.body.length>0);
  }
  for (const service of ['personal-branding','client-acquisition','b2b','b2c','both','explore']) {
    const {body} = await request('/contact?service='+service);
    assert.ok(body.includes('value="'+service+'" selected=""'));
  }
  assert.equal((await request('/unknown')).status,404);
});

test('private files stay private and posts must originate on this site',async t => {
  const {request,post} = harness(t);
  for (const path of ['/data/enquiries.sqlite','/website/package.json','/start.mjs','/build/render.cjs'])
    assert.equal((await request(path)).status,404);
  assert.equal((await request('/',{headers:{host:'other.invalid'}})).status,403);
  assert.equal((await post(fixture(),{origin:'https://other.invalid'})).status,403);
  assert.equal((await post(fixture(),{'sec-fetch-site':'cross-site'})).status,403);
  assert.equal((await request('/api/enquiries')).status,405);
});

test('rejected data, phone validation and submission limits',async t => {
  const {post} = harness(t);
  assert.equal((await post({...fixture(),method:'Phone'})).status,422);
  assert.equal((await post({...fixture(),method:'WhatsApp'})).status,422);
  assert.equal((await post({...fixture(),website:'bot'})).status,400);
  assert.equal((await post({...fixture(),message:'x'.repeat(24001)})).status,413);
  const lead = {...fixture(),method:'Phone',phone:'+1 202 555 0114'};
  for(let i=0;i<5;i++) assert.equal((await post(lead)).status,201);
  for(let i=0;i<4;i++) assert.equal((await post(fixture())).status,201);
  assert.equal((await post(fixture())).status,429);
});

test('saved entries survive a restart, private sessions do not',async t => {
  const {post,inbox,form,login,restart} = harness(t);
  const lead = {...fixture(), message:'Please confirm <sample> & next steps.'};
  assert.equal((await post(lead)).status,201);
  assert.equal((await post(lead)).status,201);
  assert.doesNotMatch((await inbox()).body,/Demo User/);
  assert.equal((await form('/enquiries/login',{code:'incorrect'})).status,403);
  const cookie = await login();
  const first = await inbox(cookie);
  assert.equal(first.body.match(/Demo User/g)?.length,1);
  assert.match(first.body,/&lt;sample&gt; &amp; next steps/);
  assert.match(first.headers['Cache-Control'], /no-store/);
  restart();
  assert.doesNotMatch((await inbox(cookie)).body,/Demo User/);
  const fresh = await login();
  assert.match((await inbox(fresh)).body,/Demo User/);
  assert.equal((await form('/enquiries/logout',{},fresh)).status,303);
  assert.doesNotMatch((await inbox(fresh)).body,/Demo User/);
});

test('inbox pagination keeps all 26 entries',async t => {
  const {post,login,inbox,request} = harness(t);
  for(let i=0;i<26;i++) assert.equal((await post({...fixture(),email:'qa'+i+'@example.org'})).status,201);
  const cookie=await login();
  const first=(await inbox(cookie)).body;
  const second=(await request('/enquiries?page=2',{headers:{cookie}})).body;
  assert.equal(first.match(/<details>/g)?.length,25);
  assert.match(first,/Older enquiries/);
  assert.equal(second.match(/<details>/g)?.length,1);
  assert.match(second,/Newer enquiries/);
});
