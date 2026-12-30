import { chromium } from '/home/fira/.bun/install/global/node_modules/patchright/index.mjs';

const USER_DATA_DIR = '/home/fira/.browser/data/profile/default';
const URL = process.argv[2] || 'about:blank';

const context = await chromium.launchPersistentContext(USER_DATA_DIR, {
  headless: false,
  channel: 'chromium',
  viewport: null,
  args: ['--no-first-run', '--no-default-browser-check', '--remote-debugging-port=9222'],
});

const pages = context.pages();
const page = pages.length ? pages[0] : await context.newPage();
if (URL !== 'about:blank') await page.goto(URL).catch(() => {});

console.log(`[launch-profile] browser up pid=${process.pid} profile=${USER_DATA_DIR}`);

const shutdown = async () => {
  try { await context.close(); } catch {}
  process.exit(0);
};
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
context.on('close', () => process.exit(0));
