import { chromium } from '/home/fira/.bun/install/global/node_modules/patchright/index.mjs';
import fs from 'fs';

const KCH = process.env.KCH || '22000220';          // 高等数学A(2)
const JXB = process.env.JXB || '60289585E226BC72E0630100007F6FA3'; // class 09 汪文军
const POLL_MS = parseInt(process.env.POLL_MS || '15000', 10);
const LOG = process.env.LOG || '/tmp/enroll.log';
const STOP_ON_SUCCESS = process.env.STOP_ON_SUCCESS !== '0';

const out = fs.createWriteStream(LOG, { flags: 'a' });
const ts = () => new Date().toISOString().replace('T', ' ').slice(0, 23);
const w = (s) => { out.write(s + '\n'); console.log(s); };

w(`\n===== enroll start ${ts()} target kch=${KCH} jxb=${JXB} poll=${POLL_MS}ms =====`);

const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');

function page() {
  return browser.contexts()[0].pages().find(p => p.url().includes('zzxkyzb_cxZzxkYzbIndex'));
}

async function tick() {
  const p = page();
  if (!p) return { err: 'page not found' };
  return await p.evaluate(async ({ KCH, JXB }) => {
    const $v = (id) => { const e = document.getElementById(id); return e ? e.value : ''; };
    const post = async (url, params) => {
      const r = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                   'X-Requested-With': 'XMLHttpRequest' },
        body: new URLSearchParams(params).toString(),
      });
      return await r.text();
    };

    const rlkz = $v('rlkz'), cdrlkz = $v('cdrlkz'), rlzlkz = $v('rlzlkz');
    const sxbj = (rlkz == '1' || cdrlkz == '1' || rlzlkz == '1') ? '1' : '0';
    const base = {
      rwlx: $v('rwlx'), rlkz, cdrlkz, rlzlkz, sxbj,
      xxkbj: $v('xxkbj_' + KCH) || '0', qz: $v('qz') || '0', cxbj: $v('cxbj_' + KCH) || '0',
      xkkz_id: $v('xkkz_id'), njdm_id: $v('njdm_id'), zyh_id: $v('zyh_id'),
      kklxdm: $v('kklxdm'), xklc: $v('xklc'), xkxnm: $v('xkxnm'), xkxqm: $v('xkxqm'),
      jcxx_id: '',
    };

    // gather candidate buttons from the DOM (fresh each tick)
    const btns = [...document.querySelectorAll('button')]
      .filter(b => (b.getAttribute('onclick') || '').includes('chooseCourseZzxk'));
    const cands = [];
    for (const b of btns) {
      const m = b.getAttribute('onclick').match(/chooseCourseZzxk\('([^']*)','([^']*)','([^']*)','([^']*)'\)/);
      if (!m) continue;
      const [, jxb_id, do_jxb_id, kch_id, jxbzls] = m;
      if (kch_id !== KCH) continue;
      if (JXB && jxb_id !== JXB) continue;
      if (!do_jxb_id || do_jxb_id === 'undefined') continue;
      const row = b.closest('tr');
      const rowText = row ? row.innerText.replace(/\s+/g, ' ').trim() : '';
      cands.push({ jxb_id, do_jxb_id, jxbzls, full: rowText.includes('已满'), rowText });
    }

    const results = [];
    for (const c of cands) {
      if (c.full) { results.push({ jxb_id: c.jxb_id, flag: 'skip', msg: '已满' }); continue; }
      const kcmc = (document.getElementById('kcmc_' + KCH) || {}).textContent || '';
      const body = Object.assign({}, base, { jxb_ids: c.do_jxb_id, kch_id: KCH, kcmc });
      let raw;
      try { raw = await post('/jwglxt/xsxk/zzxkyzbjk_xkBcZyZzxkYzb.html?gnmkdm=N253512', body); }
      catch (e) { raw = 'ERR ' + e.message; }
      let parsed; try { parsed = JSON.parse(raw); } catch { parsed = { raw }; }
      results.push({ jxb_id: c.jxb_id, rowText: c.rowText.slice(0, 160), ...parsed });
      if (parsed.flag === '1' || parsed.flag === '3' || parsed.flag === '6') break; // success
    }
    return { currentsj: $v('currentsj'), isinxksj: $v('isinxksj'), cands: cands.length, results };
  }, { KCH, JXB });
}

let done = false;
process.on('SIGINT', () => { w('# stopped'); out.end(); process.exit(0); });
process.on('SIGTERM', () => { w('# stopped'); out.end(); process.exit(0); });

while (!done) {
  let r;
  try { r = await tick(); }
  catch (e) { w(`[${ts()}] TICK ERROR ${e.message}`); await new Promise(s => setTimeout(s, POLL_MS)); continue; }

  if (r.err) { w(`[${ts()}] ${r.err}`); }
  else {
    for (const res of r.results) {
      w(`[${ts()}] srv=${r.currentsj} inxk=${r.isinxksj} jxb=${res.jxb_id} flag=${res.flag} msg=${res.msg || res.raw || ''}`);
      if (res.flag === '1' || res.flag === '3' || res.flag === '6') {
        w(`[${ts()}] *** ENROLLED ${res.jxb_id} (flag=${res.flag}) ${res.rowText || ''}`);
        done = true;
      }
    }
    if (!r.results.length) w(`[${ts()}] no candidates in DOM for kch=${KCH}`);
  }
  if (done && STOP_ON_SUCCESS) break;
  await new Promise(s => setTimeout(s, POLL_MS));
}

w(`===== enroll end ${ts()} =====`);
out.end();
await browser.close();
