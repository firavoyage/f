import { chromium } from '/home/fira/.bun/install/global/node_modules/patchright/index.mjs';
import fs from 'fs';

const LOG = '/tmp/net.log';
const out = fs.createWriteStream(LOG, { flags: 'a' });
const ts = () => new Date().toISOString().replace('T', ' ').slice(0, 23);
const w = (s) => { out.write(s + '\n'); };

w(`\n===== netlog start ${ts()} =====`);

const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');

function attach(page) {
  w(`# attach page ${page.url()}`);
  page.on('request', (req) => {
    const rt = req.resourceType();
    let extra = '';
    if (['xhr', 'fetch', 'document'].includes(rt)) {
      const pd = req.postData();
      if (pd) extra = ` POST=${pd.slice(0, 800)}`;
    }
    w(`[REQ ${ts()}] ${rt} ${req.method()} ${req.url()}${extra}`);
  });
  page.on('response', async (res) => {
    const req = res.request();
    const rt = req.resourceType();
    if (!['xhr', 'fetch', 'document', 'script'].includes(rt)) return;
    let body = '';
    try {
      const ct = (res.headers()['content-type'] || '');
      if (/json|text|javascript|html/.test(ct)) {
        const t = await res.text();
        body = ` BODY=${t.slice(0, 1500)}`;
      }
    } catch (e) { body = ` BODYERR=${e.message}`; }
    w(`[RES ${ts()}] ${res.status()} ${rt} ${req.method()} ${req.url()}${body}`);
  });
  page.on('websocket', (ws) => {
    w(`[WS ${ts()}] OPEN ${ws.url()}`);
    ws.on('framereceived', (f) => w(`[WS-IN ${ts()}] ${String(f.payload).slice(0, 600)}`));
    ws.on('framesent', (f) => w(`[WS-OUT ${ts()}] ${String(f.payload).slice(0, 600)}`));
  });
  page.on('framenavigated', (fr) => { if (fr === page.mainFrame()) w(`[NAV ${ts()}] ${fr.url()}`); });
}

const ctx = browser.contexts()[0];
for (const p of ctx.pages()) attach(p);
ctx.on('page', (p) => attach(p));

w(`# listening on ${ctx.pages().length} page(s)`);
process.on('SIGTERM', () => { w('# stopped'); out.end(); process.exit(0); });
process.on('SIGINT', () => { w('# stopped'); out.end(); process.exit(0); });
// keep alive
setInterval(() => {}, 1 << 30);
